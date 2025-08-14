import { 
  type AdminUser, 
  type InsertAdminUser, 
  type MediaAsset, 
  type InsertMediaAsset,
  type MediaViewLog,
  type InsertMediaViewLog,
  adminUsers,
  mediaAssets,
  mediaViewLogs
} from "@shared/schema";
import { db } from "./db";
import { eq, desc, count } from "drizzle-orm";

export interface IStorage {
  // Admin Users
  getAdminUser(id: string): Promise<AdminUser | undefined>;
  getAdminUserByEmail(email: string): Promise<AdminUser | undefined>;
  createAdminUser(user: InsertAdminUser): Promise<AdminUser>;
  
  // Media Assets
  getMediaAsset(id: string): Promise<MediaAsset | undefined>;
  getAllMediaAssets(): Promise<MediaAsset[]>;
  createMediaAsset(asset: InsertMediaAsset): Promise<MediaAsset>;
  
  // Media View Logs
  createMediaViewLog(log: InsertMediaViewLog): Promise<MediaViewLog>;
  getMediaViewLogs(): Promise<MediaViewLog[]>;
  getViewLogsByMediaId(mediaId: string): Promise<MediaViewLog[]>;
  
  // Analytics
  getTotalMediaCount(): Promise<number>;
  getTotalViewsCount(): Promise<number>;
  getUniqueIPsCount(): Promise<number>;
}

export class DatabaseStorage implements IStorage {
  async getAdminUser(id: string): Promise<AdminUser | undefined> {
    const [user] = await db.select().from(adminUsers).where(eq(adminUsers.id, id));
    return user || undefined;
  }

  async getAdminUserByEmail(email: string): Promise<AdminUser | undefined> {
    const [user] = await db.select().from(adminUsers).where(eq(adminUsers.email, email));
    return user || undefined;
  }

  async createAdminUser(insertUser: InsertAdminUser): Promise<AdminUser> {
    const [user] = await db
      .insert(adminUsers)
      .values(insertUser)
      .returning();
    return user;
  }

  async getMediaAsset(id: string): Promise<MediaAsset | undefined> {
    const [asset] = await db.select().from(mediaAssets).where(eq(mediaAssets.id, id));
    return asset || undefined;
  }

  async getAllMediaAssets(): Promise<MediaAsset[]> {
    return await db.select().from(mediaAssets).orderBy(desc(mediaAssets.createdAt));
  }

  async createMediaAsset(insertAsset: InsertMediaAsset): Promise<MediaAsset> {
    const [asset] = await db
      .insert(mediaAssets)
      .values(insertAsset)
      .returning();
    return asset;
  }

  async createMediaViewLog(insertLog: InsertMediaViewLog): Promise<MediaViewLog> {
    const [log] = await db
      .insert(mediaViewLogs)
      .values(insertLog)
      .returning();
    return log;
  }

  async getMediaViewLogs(): Promise<MediaViewLog[]> {
    return await db.select().from(mediaViewLogs).orderBy(desc(mediaViewLogs.timestamp));
  }

  async getViewLogsByMediaId(mediaId: string): Promise<MediaViewLog[]> {
    return await db.select().from(mediaViewLogs).where(eq(mediaViewLogs.mediaId, mediaId));
  }

  async getTotalMediaCount(): Promise<number> {
    const [result] = await db.select({ count: count() }).from(mediaAssets);
    return result.count;
  }

  async getTotalViewsCount(): Promise<number> {
    const [result] = await db.select({ count: count() }).from(mediaViewLogs);
    return result.count;
  }

  async getUniqueIPsCount(): Promise<number> {
    const result = await db.selectDistinct({ ip: mediaViewLogs.viewedByIp }).from(mediaViewLogs);
    return result.length;
  }
}

export const storage = new DatabaseStorage();
