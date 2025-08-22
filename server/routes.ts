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

  // Serve the skara.js website files
  app.get("/skara", async (req, res) => {
    const path = await import("path");
    const fs = await import("fs").then(m => m.promises);
    
    try {
      const ssxContent = await fs.readFile(path.join(process.cwd(), "skara-app", "app.ssx"), 'utf-8');
      const cssContent = await fs.readFile(path.join(process.cwd(), "skara-app", "styles.ss"), 'utf-8');
      
      // Create a simple HTML page that loads the skara.js app
      const html = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Skara.js - Ancient Simplicity, Modern Power</title>
    <style>${cssContent}</style>
    <script crossorigin src="https://unpkg.com/react@18/umd/react.development.js"></script>
    <script crossorigin src="https://unpkg.com/react-dom@18/umd/react-dom.development.js"></script>
</head>
<body>
    <div id="root"></div>
    <script>
        // Mock skara-js API using React
        const { useState, useEffect } = React;
        const h = React.createElement;
        
        function createRouter() {
          let currentRoute = window.location.pathname || '/';
          const listeners = [];
          
          return {
            navigate: (route) => {
              currentRoute = route;
              window.history.pushState({}, '', route);
              listeners.forEach(fn => fn(route));
            },
            onRoute: (fn) => {
              listeners.push(fn);
            },
            getCurrentRoute: () => currentRoute
          };
        }
        
        // Load and execute the skara.js app
        ${ssxContent
          .replace("import { h, useState, useEffect, createRouter } from 'skara-js';", "")
          .replace("export function App()", "function App()")}
        
        // Render the app
        const domContainer = document.querySelector('#root');
        const root = ReactDOM.createRoot(domContainer);
        root.render(React.createElement(App));
    </script>
</body>
</html>`;
      
      res.setHeader('Content-Type', 'text/html');
      res.send(html);
    } catch (error) {
      console.error("Error serving skara.js app:", error);
      res.status(500).send("Error loading skara.js app");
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

      const result = await callPython("update", [projectName, filename, content]);
      res.json(result);
    } catch (error) {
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
    } catch (error) {
      console.error("Error starting skara-dev:", error);
      res.status(500).json({ success: false, error: error.message });
    }
  });
}
