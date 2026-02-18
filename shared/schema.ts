
import { pgTable, text, serial, integer, boolean, timestamp, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// We'll store some local stats or favorites if needed, 
// but most data comes from the external API.
export const stats = pgTable("stats", {
  id: serial("id").primaryKey(),
  totalCommandsUsed: integer("total_commands_used").default(0),
  totalScriptsViewed: integer("total_scripts_viewed").default(0),
  activeUsers: integer("active_users").default(0),
  lastUpdated: timestamp("last_updated").defaultNow(),
});

export const insertStatsSchema = createInsertSchema(stats);
export type Stats = typeof stats.$inferSelect;
export type InsertStats = z.infer<typeof insertStatsSchema>;

// Schema for the external API data (ScriptBlox) to ensure type safety on frontend
// We don't store these in our DB, just type them for the API contract
export const ScriptBloxScriptSchema = z.object({
  _id: z.string(),
  title: z.string(),
  slug: z.string(),
  game: z.object({
    name: z.string(),
    imageUrl: z.string().optional(),
  }),
  image: z.string().optional(), // Added image field
  views: z.number(),
  verified: z.boolean(),
  key: z.boolean(),
  isPatched: z.boolean(),
  isUniversal: z.boolean(),
  createdAt: z.string(),
  updatedAt: z.string(),
});

export type ScriptBloxScript = z.infer<typeof ScriptBloxScriptSchema>;
