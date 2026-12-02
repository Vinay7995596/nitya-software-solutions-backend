"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const store_1 = require("../data/store");
const auth_1 = require("../middleware/auth");
const router = (0, express_1.Router)();
router.post("/api/leaves", auth_1.authenticateToken, (0, auth_1.allowRoles)("EMPLOYEE"), (req, res) => {
    const { fromDate, toDate, reason } = req.body;
    if (!fromDate || !toDate || !reason || fromDate > toDate) {
        res.status(400).json({ message: "Provide valid leave details" });
        return;
    }
    const leave = {
        id: (0, store_1.incrementLeaveId)(),
        userId: req.user.id,
        fromDate,
        toDate,
        reason,
        status: "PENDING",
    };
    store_1.leaveRequests.push(leave);
    res.status(201).json({
        message: "Leave request submitted",
        leave,
    });
});
router.get("/api/leaves", auth_1.authenticateToken, (req, res) => {
    if (req.user.role === "EMPLOYEE") {
        return res.json(store_1.leaveRequests.filter((l) => l.userId === req.user.id));
    }
    if (["ADMIN", "HR"].includes(req.user.role)) {
        return res.json(store_1.leaveRequests.map((l) => ({
            ...l,
            employee: store_1.users.find((u) => u.id === l.userId)?.name,
        })));
    }
    res.status(403).json({ message: "Permission denied" });
});
router.patch("/api/leaves/:id", auth_1.authenticateToken, (0, auth_1.allowRoles)("ADMIN", "HR"), (req, res) => {
    const { status } = req.body;
    if (!["APPROVED", "REJECTED"].includes(status)) {
        res.status(400).json({ message: "Invalid leave status" });
        return;
    }
    const leave = store_1.leaveRequests.find((l) => l.id === Number(req.params.id));
    if (!leave) {
        res.status(404).json({ message: "Leave request not found" });
        return;
    }
    leave.status = status;
    res.json({
        message: `Leave ${status.toLowerCase()} successfully`,
        leave,
    });
});
exports.default = router;
