import type { Express } from "express";
import { createServer, type Server } from "http";
import bcrypt from 'bcrypt';
import crypto from 'crypto';
import { storage } from "./storage";
import { 
  signupSchema, 
  loginSchema, 
  insertMediaAssetSchema,
  insertMediaViewLogSchema 
} from "@shared/schema";
import { 
  authenticateToken, 
  generateToken, 
  generateStreamingToken,
  type AuthenticatedRequest 
} from "./middleware/auth";

export async function registerRoutes(app: Express): Promise<Server> {
  
  // Authentication Routes
  app.post("/api/auth/signup", async (req, res) => {
    try {
      const validatedData = signupSchema.parse(req.body);
      
      // Check if user already exists
      const existingUser = await storage.getAdminUserByEmail(validatedData.email);
      if (existingUser) {
        return res.status(400).json({ message: "User already exists" });
      }

      // Hash password
      const hashedPassword = await bcrypt.hash(validatedData.password, 10);
      
      // Create user
      const user = await storage.createAdminUser({
        email: validatedData.email,
        hashedPassword,
      });

      // Generate token
      const token = generateToken({ id: user.id, email: user.email });

      res.status(201).json({
        token,
        user: {
          id: user.id,
          email: user.email,
          createdAt: user.createdAt,
        },
      });
    } catch (error: any) {
      res.status(400).json({ message: error.message || "Invalid request" });
    }
  });

  app.post("/api/auth/login", async (req, res) => {
    try {
      const validatedData = loginSchema.parse(req.body);
      
      // Find user
      const user = await storage.getAdminUserByEmail(validatedData.email);
      if (!user) {
        return res.status(401).json({ message: "Invalid credentials" });
      }

      // Check password
      const validPassword = await bcrypt.compare(validatedData.password, user.hashedPassword);
      if (!validPassword) {
        return res.status(401).json({ message: "Invalid credentials" });
      }

      // Generate token
      const token = generateToken({ id: user.id, email: user.email });

      res.json({
        token,
        user: {
          id: user.id,
          email: user.email,
          createdAt: user.createdAt,
        },
      });
    } catch (error: any) {
      res.status(400).json({ message: error.message || "Invalid request" });
    }
  });

  // Media Routes
  app.post("/api/media", authenticateToken, async (req: AuthenticatedRequest, res) => {
    try {
      const validatedData = insertMediaAssetSchema.parse(req.body);
      
      const mediaAsset = await storage.createMediaAsset(validatedData);
      
      res.status(201).json(mediaAsset);
    } catch (error: any) {
      res.status(400).json({ message: error.message || "Invalid request" });
    }
  });

  app.get("/api/media", authenticateToken, async (req: AuthenticatedRequest, res) => {
    try {
      const mediaAssets = await storage.getAllMediaAssets();
      res.json(mediaAssets);
    } catch (error: any) {
      res.status(500).json({ message: "Failed to fetch media assets" });
    }
  });

  app.get("/api/media/:id/stream-url", async (req, res) => {
    try {
      const { id } = req.params;
      
      // Verify media exists
      const media = await storage.getMediaAsset(id);
      if (!media) {
        return res.status(404).json({ message: "Media not found" });
      }

      // Log the view
      const clientIp = req.ip || req.connection.remoteAddress || 'unknown';
      await storage.createMediaViewLog({
        mediaId: id,
        viewedByIp: clientIp,
      });

      // Generate streaming token
      const streamingToken = generateStreamingToken(id);
      
      // Create secure URL (in production, this would point to your CDN/streaming service)
      const baseUrl = process.env.STREAMING_BASE_URL || 'https://stream.example.com';
      const streamUrl = `${baseUrl}/stream/${id}?token=${streamingToken}`;
      
      const expiresAt = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes from now

      res.json({
        streamUrl,
        expiresAt: expiresAt.toISOString(),
      });
    } catch (error: any) {
      res.status(500).json({ message: "Failed to generate streaming URL" });
    }
  });

  // Analytics Routes
  app.get("/api/analytics/stats", authenticateToken, async (req: AuthenticatedRequest, res) => {
    try {
      const [totalMedia, totalViews, uniqueIPs] = await Promise.all([
        storage.getTotalMediaCount(),
        storage.getTotalViewsCount(),
        storage.getUniqueIPsCount(),
      ]);

      res.json({
        totalMedia,
        totalViews,
        uniqueIPs,
        streamingHours: Math.floor(totalViews * 8.5), // Estimated based on average view time
      });
    } catch (error: any) {
      res.status(500).json({ message: "Failed to fetch analytics" });
    }
  });

  app.get("/api/analytics/view-logs", authenticateToken, async (req: AuthenticatedRequest, res) => {
    try {
      const viewLogs = await storage.getMediaViewLogs();
      res.json(viewLogs);
    } catch (error: any) {
      res.status(500).json({ message: "Failed to fetch view logs" });
    }
  });

  // Admin Users Routes
  app.get("/api/admin-users", authenticateToken, async (req: AuthenticatedRequest, res) => {
    try {
      // In a real app, you'd have a method to get all admin users
      // For now, return current user info
      const user = await storage.getAdminUser(req.user!.id);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
      
      res.json([{
        id: user.id,
        email: user.email,
        createdAt: user.createdAt,
      }]);
    } catch (error: any) {
      res.status(500).json({ message: "Failed to fetch admin users" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
