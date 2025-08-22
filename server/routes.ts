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

// Setup playground routes using Python backend
async function setupPlaygroundRoutes(app: Express) {
  const { spawn } = await import("child_process");
  const path = await import("path");

  // Helper function to call Python script
  const callPython = (command: string, args: string[] = []): Promise<any> => {
    return new Promise((resolve, reject) => {
      const pythonScript = path.join(process.cwd(), "server", "playground_manager.py");
      const pythonProcess = spawn("python", [pythonScript, command, ...args], {
        stdio: ["pipe", "pipe", "pipe"]
      });

      let output = "";
      let errorOutput = "";

      pythonProcess.stdout.on("data", (data) => {
        output += data.toString();
      });

      pythonProcess.stderr.on("data", (data) => {
        errorOutput += data.toString();
      });

      pythonProcess.on("close", (code) => {
        if (code === 0) {
          try {
            const result = JSON.parse(output.trim());
            resolve(result);
          } catch (e) {
            reject(new Error(`Invalid JSON response: ${output}`));
          }
        } else {
          reject(new Error(`Python script failed with code ${code}: ${errorOutput}`));
        }
      });

      pythonProcess.on("error", (error) => {
        reject(error);
      });
    });
  };

  // Create new playground project
  app.post("/api/playground/create", async (req, res) => {
    try {
      const { projectName, files } = req.body;
      
      if (!projectName || !files) {
        return res.status(400).json({ success: false, error: "Missing projectName or files" });
      }

      const result = await callPython("create", [projectName, JSON.stringify(files)]);
      res.json(result);
    } catch (error: any) {
      console.error("Error creating playground project:", error);
      res.status(500).json({ success: false, error: error.message });
    }
  });

  // Update file in playground project
  app.put("/api/playground/:projectName/:filename", async (req, res) => {
    try {
      const { projectName, filename } = req.params;
      const { content } = req.body;

      const result = await callPython("update", [projectName, filename, content]);
      res.json(result);
    } catch (error: any) {
      console.error("Error updating file:", error);
      res.status(500).json({ success: false, error: error.message });
    }
  });

  // Start skara-dev for project
  app.post("/api/playground/:projectName/start", async (req, res) => {
    try {
      const { projectName } = req.params;

      const result = await callPython("start", [projectName]);
      
      if (result.success) {
        res.json(result);
      } else {
        res.status(500).json(result);
      }
    } catch (error: any) {
      console.error("Error starting skara-dev:", error);
      res.status(500).json({ success: false, error: error.message });
    }
  });

  // Start skara-dev server for the skara.js website
  let skaraServerPort: number | null = null;
  
  app.get("/skara", async (req, res) => {
    try {
      // Start skara-dev server if not running
      if (!skaraServerPort) {
        const result = await callPython("start", ["skara-app"]);
        if (result.success) {
          skaraServerPort = result.port;
        } else {
          return res.status(500).send("Failed to start skara-dev server");
        }
      }
      
      // Proxy to the skara-dev server
      const fetch = (await import('node-fetch')).default;
      try {
        const response = await fetch(`http://localhost:${skaraServerPort}`);
        const html = await response.text();
        res.send(html);
      } catch (proxyError) {
        console.error("Proxy error:", proxyError);
        res.status(500).send("Error connecting to skara.js app");
      }
    } catch (error: any) {
      console.error("Error starting skara-dev:", error);
      res.status(500).send("Error loading skara.js app");
    }
  });

  // Proxy static assets for skara app
  app.get("/skara/*", async (req, res) => {
    try {
      if (!skaraServerPort) {
        return res.status(404).send("Skara server not running");
      }
      
      const path = req.path.replace("/skara", "");
      const fetch = (await import('node-fetch')).default;
      try {
        const response = await fetch(`http://localhost:${skaraServerPort}${path}`);
        
        // Set appropriate content type
        const contentType = response.headers.get('content-type');
        if (contentType) {
          res.set('Content-Type', contentType);
        }
        
        const content = await response.buffer();
        res.send(content);
      } catch (proxyError) {
        console.error("Proxy error:", proxyError);
        res.status(404).send("Not found");
      }
    } catch (error: any) {
      console.error("Error proxying skara asset:", error);
      res.status(500).send("Error loading asset");
    }
  });
}
