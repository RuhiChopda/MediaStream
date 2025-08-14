import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, uuid, pgEnum } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";
import { relations } from "drizzle-orm";

export const mediaTypeEnum = pgEnum('media_type', ['video', 'audio']);

export const adminUsers = pgTable("admin_users", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  email: text("email").notNull().unique(),
  hashedPassword: text("hashed_password").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const mediaAssets = pgTable("media_assets", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  type: mediaTypeEnum("type").notNull(),
  fileUrl: text("file_url").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const mediaViewLogs = pgTable("media_view_logs", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  mediaId: uuid("media_id").notNull().references(() => mediaAssets.id, { onDelete: "cascade" }),
  viewedByIp: text("viewed_by_ip").notNull(),
  timestamp: timestamp("timestamp").defaultNow().notNull(),
});

export const mediaAssetsRelations = relations(mediaAssets, ({ many }) => ({
  viewLogs: many(mediaViewLogs),
}));

export const mediaViewLogsRelations = relations(mediaViewLogs, ({ one }) => ({
  mediaAsset: one(mediaAssets, {
    fields: [mediaViewLogs.mediaId],
    references: [mediaAssets.id],
  }),
}));

export const insertAdminUserSchema = createInsertSchema(adminUsers).pick({
  email: true,
  hashedPassword: true,
});

export const signupSchema = createInsertSchema(adminUsers).pick({
  email: true,
}).extend({
  password: z.string().min(8, "Password must be at least 8 characters"),
});

export const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(1, "Password is required"),
});

export const insertMediaAssetSchema = createInsertSchema(mediaAssets).pick({
  title: true,
  type: true,
  fileUrl: true,
});

export const insertMediaViewLogSchema = createInsertSchema(mediaViewLogs).pick({
  mediaId: true,
  viewedByIp: true,
});

export type AdminUser = typeof adminUsers.$inferSelect;
export type InsertAdminUser = z.infer<typeof insertAdminUserSchema>;
export type SignupRequest = z.infer<typeof signupSchema>;
export type LoginRequest = z.infer<typeof loginSchema>;

export type MediaAsset = typeof mediaAssets.$inferSelect;
export type InsertMediaAsset = z.infer<typeof insertMediaAssetSchema>;

export type MediaViewLog = typeof mediaViewLogs.$inferSelect;
export type InsertMediaViewLog = z.infer<typeof insertMediaViewLogSchema>;
