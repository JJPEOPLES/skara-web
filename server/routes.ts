import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";

export async function registerRoutes(app: Express): Promise<Server> {
  // Import dependencies
  const { sendContactEmail } = await import("./email");
  const { contactFormSchema } = await import("@shared/schema");
  const { ZodError } = await import("zod");
  const fs = await import("fs");
  const path = await import("path");
  const { spawn } = await import("child_process");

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

  // Playground file management endpoints
  const playgroundDir = path.join(process.cwd(), "playground-projects");

  // Ensure playground directory exists
  if (!fs.existsSync(playgroundDir)) {
    fs.mkdirSync(playgroundDir, { recursive: true });
  }

  // Create new playground project
  app.post("/api/playground/create", async (req, res) => {
    try {
      const { projectName, files } = req.body;
      const projectPath = path.join(playgroundDir, projectName);

      // Create project directory
      if (!fs.existsSync(projectPath)) {
        fs.mkdirSync(projectPath, { recursive: true });
      }

      // Write files
      for (const [filename, content] of Object.entries(files)) {
        fs.writeFileSync(path.join(projectPath, filename), content as string);
      }

      // Create package.json if it doesn't exist
      const packageJsonPath = path.join(projectPath, "package.json");
      if (!fs.existsSync(packageJsonPath)) {
        const packageJson = {
          name: projectName,
          version: "1.0.0",
          scripts: {
            start: "skara-dev-server",
            dev: "skara-dev-server"
          },
          dependencies: {
            "skara-js": "^13.0.0"
          }
        };
        fs.writeFileSync(packageJsonPath, JSON.stringify(packageJson, null, 2));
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

      fs.writeFileSync(filePath, content);
      res.json({ success: true });
    } catch (error) {
      console.error("Error updating file:", error);
      res.status(500).json({ success: false, error: error.message });
    }
  });

  // Get file content
  app.get("/api/playground/:projectName/:filename", async (req, res) => {
    try {
      const { projectName, filename } = req.params;
      const filePath = path.join(playgroundDir, projectName, filename);
      
      if (fs.existsSync(filePath)) {
        const content = fs.readFileSync(filePath, "utf8");
        res.json({ success: true, content });
      } else {
        res.status(404).json({ success: false, error: "File not found" });
      }
    } catch (error) {
      console.error("Error reading file:", error);
      res.status(500).json({ success: false, error: error.message });
    }
  });

  // Start skara-dev-server for project
  app.post("/api/playground/:projectName/start", async (req, res) => {
    try {
      const { projectName } = req.params;
      const projectPath = path.join(playgroundDir, projectName);

      if (!fs.existsSync(projectPath)) {
        return res.status(404).json({ success: false, error: "Project not found" });
      }

      // Find available port (starting from 3001)
      let port = 3001;
      const findPort = () => {
        return new Promise((resolve) => {
          const server = require("net").createServer();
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

      port = await findPort() as number;

      // Start skara-dev-server
      const child = spawn("npx", ["skara-dev-server", "--port", port.toString()], {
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
          res.status(500).json({ 
            success: false, 
            error: "Server failed to start", 
            output 
          });
        }
      }, 10000);

      child.on("close", (code) => {
        clearTimeout(timeout);
        if (!started) {
          res.status(500).json({ 
            success: false, 
            error: `Server exited with code ${code}`, 
            output 
          });
        }
      });

      // Check if started after 3 seconds
      setTimeout(() => {
        if (started) {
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
      console.error("Error starting skara-dev-server:", error);
      res.status(500).json({ success: false, error: error.message });
    }
  });

  // Proxy requests to playground projects
  app.get("/playground-preview/:port/*", (req, res) => {
    const { port } = req.params;
    const path = req.params[0] || "";
    const targetUrl = `http://localhost:${port}/${path}`;
    
    // Simple proxy
    require("http").get(targetUrl, (proxyRes) => {
      res.set(proxyRes.headers);
      proxyRes.pipe(res);
    }).on("error", () => {
      res.status(500).send("Playground server not running");
    });
  });

  const httpServer = createServer(app);

  return httpServer;
}
