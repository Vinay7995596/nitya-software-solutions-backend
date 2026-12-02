import { Router, Response } from "express";
import { holidays } from "../data/store";
import { AuthRequest, authenticateToken, allowRoles } from "../middleware/auth";

const router = Router();

router.get(
  "/api/holidays",
  authenticateToken,
  (_req: AuthRequest, res: Response) => {
    res.json(holidays);
    
  }
);

router.post(
  "/api/holidays",
  authenticateToken,
  allowRoles("ADMIN", "HR"),
  (req: AuthRequest, res: Response) => {
    const { name, date } = req.body;

    if (!name || !date) {
      res.status(400).json({ message: "Holiday name and date are required" });
      return;
    }

    const holiday = {
      id: Date.now(),
      name,
      date,
    };

    holidays.push(holiday);

    res.status(201).json({
      message: "Holiday added successfully",
      holiday,
    });
  }
);

export default router;
