import type { Express } from "express";
import { createServer, type Server } from "http";
import { searchSearXNG } from "./searxng";
import { searchQuerySchema } from "@shared/schema";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  app.get("/api/search", async (req, res) => {
    try {
      const parsed = searchQuerySchema.safeParse({
        q: req.query.q,
        categories: req.query.categories || "general",
        page: req.query.page ? Number(req.query.page) : 1,
      });

      if (!parsed.success) {
        return res.status(400).json({ 
          error: "Invalid search query",
          details: parsed.error.flatten() 
        });
      }

      const { q, categories, page } = parsed.data;
      const results = await searchSearXNG(q, categories, page);
      
      return res.json(results);
    } catch (error) {
      console.error("Search error:", error);
      return res.status(500).json({ 
        error: "Failed to perform search" 
      });
    }
  });

  return httpServer;
}
