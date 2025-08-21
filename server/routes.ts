import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";

export async function registerRoutes(app: Express): Promise<Server> {
  // Import dependencies for contact form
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

  // use storage to perform CRUD operations on the storage interface
  // e.g. storage.insertUser(user) or storage.getUserByUsername(username)

  const httpServer = createServer(app);

  return httpServer;
}
