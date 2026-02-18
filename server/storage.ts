
import { db } from "./db";
import { stats, type Stats, type InsertStats } from "@shared/schema";
import { eq, sql } from "drizzle-orm";

export interface IStorage {
  getStats(): Promise<Stats>;
  incrementStats(type: 'command' | 'view'): Promise<Stats>;
  updateActiveUsers(count: number): Promise<Stats>;
}

export class DatabaseStorage implements IStorage {
  async getStats(): Promise<Stats> {
    const [existing] = await db.select().from(stats).limit(1);
    if (existing) return existing;
    
    // Create initial stats if not exists with some realistic starting data
    const [created] = await db.insert(stats).values({
      activeUsers: Math.floor(Math.random() * 50) + 10
    }).returning();
    return created;
  }

  async incrementStats(type: 'command' | 'view'): Promise<Stats> {
    const existing = await this.getStats();
    
    const updateData = type === 'command' 
      ? { totalCommandsUsed: sql`${stats.totalCommandsUsed} + 1` }
      : { totalScriptsViewed: sql`${stats.totalScriptsViewed} + 1` };

    const [updated] = await db
      .update(stats)
      .set(updateData)
      .where(eq(stats.id, existing.id))
      .returning();
      
    return updated;
  }

  async updateActiveUsers(count: number): Promise<Stats> {
    const existing = await this.getStats();
    const [updated] = await db
      .update(stats)
      .set({ activeUsers: count })
      .where(eq(stats.id, existing.id))
      .returning();
    return updated;
  }
}

export const storage = new DatabaseStorage();
