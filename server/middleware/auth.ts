import jwt from 'jsonwebtoken';
import type { Request, Response, NextFunction } from 'express';

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

export interface AuthenticatedRequest extends Request {
  user?: {
    id: string;
    email: string;
  };
}

export const authenticateToken = (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ message: 'Access token required' });
  }

  jwt.verify(token, JWT_SECRET, (err: any, user: any) => {
    if (err) {
      return res.status(403).json({ message: 'Invalid or expired token' });
    }
    req.user = user;
    next();
  });
};

export const generateToken = (user: { id: string; email: string }) => {
  return jwt.sign(user, JWT_SECRET, { expiresIn: '24h' });
};

export const generateStreamingToken = (mediaId: string) => {
  return jwt.sign({ mediaId }, JWT_SECRET, { expiresIn: '10m' });
};

export const verifyStreamingToken = (token: string) => {
  return jwt.verify(token, JWT_SECRET) as { mediaId: string };
};
