import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";

export type AuthUser = {
  id: string;
  email: string;
  role: string;
};

export type AuthRequest = Request & { user?: AuthUser };

const getTokenFromHeader = (req: Request) => {
  const header = req.headers.authorization;
  if (!header) return null;
  const [type, token] = header.split(" ");
  if (type !== "Bearer" || !token) return null;
  return token;
};

export const requireAuth = (req: AuthRequest, res: Response, next: NextFunction) => {
  const token = getTokenFromHeader(req);
  if (!token) {
    return res.status(401).json({ error: "Missing auth token" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || "") as AuthUser;
    req.user = decoded;
    next();
  } catch (_err) {
    return res.status(401).json({ error: "Invalid auth token" });
  }
};

export const optionalAuth = (req: AuthRequest, res: Response, next: NextFunction) => {
  const token = getTokenFromHeader(req);
  if (!token) {
    return next();
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || "") as AuthUser;
    req.user = decoded;
    next();
  } catch (_err) {
    return res.status(401).json({ error: "Invalid auth token" });
  }
};

export const requireRole = (role: string) => {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    if (!req.user) {
      return res.status(401).json({ error: "Missing auth token" });
    }
    if (req.user.role !== role) {
      return res.status(403).json({ error: "Insufficient role" });
    }
    next();
  };
};
