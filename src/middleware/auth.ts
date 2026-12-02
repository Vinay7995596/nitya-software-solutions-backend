import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { Role, AuthUser } from "../types";
import { config } from "../config";

export interface AuthRequest extends Request {
  user?: AuthUser;
}

export function authenticateToken(
  req: AuthRequest,
  res: Response,
  next: NextFunction
): void {
  const authHeader = req.headers.authorization?.split(' ')[1];

  if (!authHeader) {
    
    res.status(401).json({ message: "Access token required" });
    return;
  }
  const token = authHeader

  if (!token) {

    res.status(401).json({ message: "Access token required" });
    return;
  }

  try {
    const decoded = jwt.verify(token, config.jwtSecret) as AuthUser;
    req.user = decoded;
    next();
  } catch {
    res.status(401).json({ message: "Invalid or expired token" });
  }
}

export function allowRoles(...roles: Role[]) {
  return (req: AuthRequest, res: Response, next: NextFunction): void => {
    if (!req.user || !roles.includes(req.user.role)) {
      res.status(403).json({ message: "You don't have permission" });
      return;
    }
    next();
  };
}
