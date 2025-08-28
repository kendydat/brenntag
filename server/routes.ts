import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertQuoteRequestSchema, insertContactMessageSchema, insertJobApplicationSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Quote requests
  app.post("/api/quote-requests", async (req, res) => {
    try {
      const quoteRequest = insertQuoteRequestSchema.parse(req.body);
      const created = await storage.createQuoteRequest(quoteRequest);
      res.json(created);
    } catch (error) {
      res.status(400).json({ message: "Invalid quote request data", error });
    }
  });

  app.get("/api/quote-requests", async (req, res) => {
    try {
      const quoteRequests = await storage.getQuoteRequests();
      res.json(quoteRequests);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch quote requests", error });
    }
  });

  // Contact messages
  app.post("/api/contact-messages", async (req, res) => {
    try {
      const contactMessage = insertContactMessageSchema.parse(req.body);
      const created = await storage.createContactMessage(contactMessage);
      res.json(created);
    } catch (error) {
      res.status(400).json({ message: "Invalid contact message data", error });
    }
  });

  app.get("/api/contact-messages", async (req, res) => {
    try {
      const contactMessages = await storage.getContactMessages();
      res.json(contactMessages);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch contact messages", error });
    }
  });

  // Job applications
  app.post("/api/job-applications", async (req, res) => {
    try {
      const jobApplication = insertJobApplicationSchema.parse(req.body);
      const created = await storage.createJobApplication(jobApplication);
      res.json(created);
    } catch (error) {
      res.status(400).json({ message: "Invalid job application data", error });
    }
  });

  app.get("/api/job-applications", async (req, res) => {
    try {
      const jobApplications = await storage.getJobApplications();
      res.json(jobApplications);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch job applications", error });
    }
  });

  // Products
  app.get("/api/products", async (req, res) => {
    try {
      const { category, letter } = req.query;
      
      let products;
      if (category && typeof category === "string") {
        products = await storage.getProductsByCategory(category);
      } else if (letter && typeof letter === "string") {
        products = await storage.getProductsByFirstLetter(letter);
      } else {
        products = await storage.getProducts();
      }
      
      res.json(products);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch products", error });
    }
  });

  app.get("/api/products/:id", async (req, res) => {
    try {
      const product = await storage.getProduct(req.params.id);
      if (!product) {
        return res.status(404).json({ message: "Product not found" });
      }
      res.json(product);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch product", error });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
