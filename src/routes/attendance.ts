import { Router, Response } from "express";
import { attendance, incrementAttendanceId } from "../data/store";
import { AuthRequest, authenticateToken, allowRoles } from "../middleware/auth";

const router = Router();

router.post(
  "/api/attendance/check-in",
  authenticateToken,
  allowRoles("EMPLOYEE"),
  (req: AuthRequest, res: Response) => {
    const today = new Date().toISOString().slice(0, 10);

    const existing = attendance.find(
      (a) => a.userId === req.user!.id && a.date === today
    );

    if (existing) {
      res.status(400).json({ message: "Already checked in today" });
      return;
    }

    const record = {
      id: incrementAttendanceId(),
      userId: req.user!.id,
      date: today,
      checkIn: new Date().toISOString(),
      checkOut: null,
      workingHours: 0,
    };

    attendance.push(record);

    res.status(201).json({
      message: "Check-in successful",
      attendance: record,
    });
  }
);

router.post(
  "/api/attendance/check-out",
  authenticateToken,
  allowRoles("EMPLOYEE"),
  (req: AuthRequest, res: Response) => {
    const today = new Date().toISOString().slice(0, 10);

    const record = attendance.find(
      (a) => a.userId === req.user!.id && a.date === today
    );

    if (!record || record.checkOut) {
      res.status(400).json({ message: "No active check-in found" });
      return;
    }

    record.checkOut = new Date().toISOString();

    const difference =
      new Date(record.checkOut).getTime() -
      new Date(record.checkIn).getTime();

    record.workingHours = Number(
      (difference / (1000 * 60 * 60)).toFixed(2)
    );

    res.json({
      message: "Check-out successful",
      attendance: record,
    });
  }
);

router.get(
  "/api/attendance/me",
  authenticateToken,
  allowRoles("EMPLOYEE"),
  (req: AuthRequest, res: Response) => {
    const records = attendance.filter((a) => a.userId === req.user!.id);
    res.json(records);
  }
);

router.get(
  "/api/attendance",
  authenticateToken,
  allowRoles("ADMIN", "HR"),
  (_req: AuthRequest, res: Response) => {
    res.json(
      attendance.map((record) => ({
        ...record,
        employee: record.employee ?? undefined,
      }))
    );
  }
);

export default router;
