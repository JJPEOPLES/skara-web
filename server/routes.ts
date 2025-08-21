import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";

export async function registerRoutes(app: Express): Promise<Server> {
  // Import dependencies
  const { sendContactEmail } = await import("./email");
  const { contactFormSchema } = await import("@shared/schema");
  const { ZodError } = await import("zod");

  // Contact form endpoint
  app.post("/api/contact", async (req, res) => {
    try {
      // Validate the request body
      const validatedData = contactFormSchema.parse(req.body);
      
      // Send the email
      await sendContactEmail(validatedData);
      
      res.json({ 
        success: true, 
        message: "Message sent successfully! We'll get back to you soon." 
      });
    } catch (error) {
      console.error("Contact form error:", error);
      
      if (error instanceof ZodError) {
        return res.status(400).json({
          success: false,
          message: "Invalid form data",
          errors: error.errors
        });
      }
      
      res.status(500).json({
        success: false,
        message: "Failed to send message. Please try again later."
      });
    }
  });

  // Setup playground after server starts
  setupPlaygroundRoutes(app);

  const httpServer = createServer(app);
  return httpServer;
}

// Setup playground routes after server initialization  
async function setupPlaygroundRoutes(app: Express) {
  const fs = await import("fs/promises");
  const fsSynd = await import("fs");
  const path = await import("path");
  const { spawn } = await import("child_process");
  const { createServer } = await import("net");

  const playgroundDir = path.join(process.cwd(), "playground-projects");

  // Ensure playground directory exists
  if (!fsSynd.existsSync(playgroundDir)) {
    fsSynd.mkdirSync(playgroundDir, { recursive: true });
  }

  // Create new playground project
  app.post("/api/playground/create", async (req, res) => {
    try {
      const { projectName, files } = req.body;
      
      if (!projectName || !files) {
        return res.status(400).json({ success: false, error: "Missing projectName or files" });
      }

      const projectPath = path.join(playgroundDir, projectName);

      // Create project directory
      if (!fsSynd.existsSync(projectPath)) {
        await fs.mkdir(projectPath, { recursive: true });
      }

      // Write files
      for (const [filename, content] of Object.entries(files)) {
        await fs.writeFile(path.join(projectPath, filename), content as string);
      }

      // Create package.json if it doesn't exist
      const packageJsonPath = path.join(projectPath, "package.json");
      if (!fsSynd.existsSync(packageJsonPath)) {
        const packageJson = {
          name: projectName,
          version: "1.0.0",
          scripts: {
            start: "skara-dev",
            dev: "skara-dev"
          },
          dependencies: {
            "skara-js": "^13.0.0"
          }
        };
        await fs.writeFile(packageJsonPath, JSON.stringify(packageJson, null, 2));
      }

      res.json({ success: true, projectPath });
    } catch (error) {
      console.error("Error creating playground project:", error);
      res.status(500).json({ success: false, error: error.message });
    }
  });

  // Update file in playground project
  app.put("/api/playground/:projectName/:filename", async (req, res) => {
    try {
      const { projectName, filename } = req.params;
      const { content } = req.body;
      const filePath = path.join(playgroundDir, projectName, filename);

      await fs.writeFile(filePath, content);
      res.json({ success: true });
    } catch (error) {
      console.error("Error updating file:", error);
      res.status(500).json({ success: false, error: error.message });
    }
  });

  // Start skara-dev for project
  app.post("/api/playground/:projectName/start", async (req, res) => {
    try {
      const { projectName } = req.params;
      const projectPath = path.join(playgroundDir, projectName);

      if (!fsSynd.existsSync(projectPath)) {
        return res.status(404).json({ success: false, error: "Project not found" });
      }

      // Find available port (starting from 3001)
      let port = 3001;
      const findPort = (): Promise<number> => {
        return new Promise((resolve) => {
          const server = createServer();
          server.listen(port, () => {
            server.once("close", () => resolve(port));
            server.close();
          });
          server.on("error", () => {
            port++;
            resolve(findPort());
          });
        });
      };

      port = await findPort();

      // Start skara-dev 
      const child = spawn("npx", ["skara-dev", "--port", port.toString()], {
        cwd: projectPath,
        stdio: ["pipe", "pipe", "pipe"]
      });

      let output = "";
      let started = false;

      child.stdout.on("data", (data) => {
        output += data.toString();
        if (data.toString().includes("Server running") || data.toString().includes("localhost")) {
          started = true;
        }
      });

      child.stderr.on("data", (data) => {
        output += data.toString();
      });

      // Wait for server to start or timeout
      const timeout = setTimeout(() => {
        if (!started) {
          child.kill();
          if (!res.headersSent) {
            res.status(500).json({ 
              success: false, 
              error: "Server failed to start", 
              output 
            });
          }
        }
      }, 10000);

      child.on("close", (code) => {
        clearTimeout(timeout);
        if (!started && !res.headersSent) {
          res.status(500).json({ 
            success: false, 
            error: `Server exited with code ${code}`, 
            output 
          });
        }
      });

      // Check if started after 3 seconds
      setTimeout(() => {
        if (started && !res.headersSent) {
          clearTimeout(timeout);
          res.json({ 
            success: true, 
            port, 
            url: `http://localhost:${port}`,
            pid: child.pid
          });
        }
      }, 3000);

    } catch (error) {
      console.error("Error starting skara-dev:", error);
      if (!res.headersSent) {
        res.status(500).json({ success: false, error: error.message });
      }
    }
  });
}
