
import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  // Seed initial stats if empty
  const initialStats = await storage.getStats();
  if (initialStats.totalScriptsViewed === 0 && initialStats.totalCommandsUsed === 0) {
    console.log("Seeding initial stats...");
    // Just to make it look used
    // We can't easily "set" arbitrary values with the current interface,
    // but the getStats() ensures a row exists.
    // If we want to seed realistic looking numbers we'd need a method for that, 
    // but starting at 0 is fine for a new app.
  }

  // Stats endpoints
  app.get(api.stats.get.path, async (_req, res) => {
    const stats = await storage.getStats();
    res.json(stats);
  });

  app.post(api.stats.increment.path, async (req, res) => {
    try {
      const { type } = api.stats.increment.input.parse(req.body);
      const stats = await storage.incrementStats(type);
      res.json(stats);
    } catch (e) {
      res.status(400).json({ message: "Invalid type" });
    }
  });

  app.post("/api/stats/active-users", async (req, res) => {
    try {
      const { count } = z.object({ count: z.number() }).parse(req.body);
      const stats = await storage.updateActiveUsers(count);
      res.json(stats);
    } catch (e) {
      res.status(400).json({ message: "Invalid count" });
    }
  });

  // Proxy to ScriptBlox API
  app.get(api.scripts.list.path, async (req, res) => {
    try {
      // Validate input params
      const query = api.scripts.list.input.parse(req.query);
      
      const params = new URLSearchParams();
      params.append("page", query.page.toString());
      params.append("mode", query.mode);
      params.append("max", "20"); // hardcoded max per page

      let url = "https://scriptblox.com/api/script/search";
      
      if (query.q) {
        params.append("q", query.q);
      } else {
        // If no query, use fetch endpoint for "recent"
        url = "https://scriptblox.com/api/script/fetch";
      }

      // Add sort params if present
      if (query.sort) params.append("sortBy", query.sort); // Changed 'sort' to 'sortBy'
      if (query.order) params.append("order", query.order);

      console.log(`Proxying to: ${url}?${params.toString()}`);
      
      const response = await fetch(`${url}?${params.toString()}`);
      
      if (!response.ok) {
        throw new Error(`ScriptBlox API error: ${response.statusText}`);
      }
      
      const data = await response.json();
      res.json(data);
    } catch (error) {
      console.error("Script proxy error:", error);
      res.status(500).json({ message: "Failed to fetch scripts" });
    }
  });

  return httpServer;
}
