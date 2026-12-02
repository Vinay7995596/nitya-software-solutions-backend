import { Router, Response } from "express";
import { leaveRequests, incrementLeaveId, users } from "../data/store";
import { AuthRequest, authenticateToken, allowRoles } from "../middleware/auth";

const router = Router();

router.post(
  "/api/leaves",
  authenticateToken,
  allowRoles("EMPLOYEE"),
  (req: AuthRequest, res: Response) => {
    const { fromDate, toDate, reason } = req.body;

    if (!fromDate || !toDate || !reason || fromDate > toDate) {
      res.status(400).json({ message: "Provide valid leave details" });
      return;
    }

    const leave = {
      id: incrementLeaveId(),
      userId: req.user!.id,
      fromDate,
      toDate,
      reason,
      status: "PENDING",
    };

    leaveRequests.push(leave);

    res.status(201).json({
      message: "Leave request submitted",
      leave,
    });
  }
);

router.get(
  "/api/leaves",
  authenticateToken,
  (req: AuthRequest, res: Response) => {
    if (req.user!.role === "EMPLOYEE") {
      return res.json(
        leaveRequests.filter((l) => l.userId === req.user!.id)
      );
    }

    if (["ADMIN", "HR"].includes(req.user!.role)) {
      return res.json(
        leaveRequests.map((l) => ({
          ...l,
          employee: users.find((u) => u.id === l.userId)?.name,
        }))
      );
    }

    res.status(403).json({ message: "Permission denied" });
  }
);

router.patch(
  "/api/leaves/:id",
  authenticateToken,
  allowRoles("ADMIN", "HR"),
  (req: AuthRequest, res: Response) => {
    const { status } = req.body;

    if (!["APPROVED", "REJECTED"].includes(status)) {
      res.status(400).json({ message: "Invalid leave status" });
      return;
    }

    const leave = leaveRequests.find(
      (l) => l.id === Number(req.params.id)
    );

    if (!leave) {
      res.status(404).json({ message: "Leave request not found" });
      return;
    }

    leave.status = status;

    res.json({
      message: `Leave ${status.toLowerCase()} successfully`,
      leave,
    });
  }
);

export default router;
