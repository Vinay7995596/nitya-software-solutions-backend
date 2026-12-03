import { Router, Response } from "express";
import bcrypt from "bcryptjs";
import { users, incrementUserId } from "../data/store";
import { AuthRequest, authenticateToken, allowRoles } from "../middleware/auth";
import { User } from "../types";

const router = Router();

router.get(
  "/api/employees",
  authenticateToken,
  allowRoles("ADMIN", "HR"),
  (_req: AuthRequest, res: Response) => {
    res.json(users.map(({ password, ...user }) => user));
  }
);

router.post(
  "/api/employees",
  authenticateToken,
  allowRoles("ADMIN", "HR"),
  async (req: AuthRequest, res: Response) => {
    const { name, email, password, department } = req.body;

    if (!name || !email || !password || !department) {
      res.status(400).json({ message: "All employee fields are required" });
      return;
    }

    if (users.some((u) => u.email === email)) {
      res.status(409).json({ message: "Email already exists" });
      return;
    }

    const newUser: User = {
      id: incrementUserId(),
      name,
      email,
      password: await bcrypt.hash(password, 10),
      role: "EMPLOYEE",
      department,
      designation: req.body.designation || "Employee",
    };

    users.push(newUser);

    const { password: _, ...employee } = newUser;

    res.status(201).json({
      message: "Employee created successfully",
      employee,
    });
  }
);

export default router;
