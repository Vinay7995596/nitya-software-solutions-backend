"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const store_1 = require("../data/store");
const auth_1 = require("../middleware/auth");
const router = (0, express_1.Router)();
router.post("/api/attendance/check-in", auth_1.authenticateToken, (0, auth_1.allowRoles)("EMPLOYEE"), (req, res) => {
    const today = new Date().toISOString().slice(0, 10);
    const existing = store_1.attendance.find((a) => a.userId === req.user.id && a.date === today);
    if (existing) {
        res.status(400).json({ message: "Already checked in today" });
        return;
    }
    const record = {
        id: (0, store_1.incrementAttendanceId)(),
        userId: req.user.id,
        date: today,
        checkIn: new Date().toISOString(),
        checkOut: null,
        workingHours: 0,
    };
    store_1.attendance.push(record);
    res.status(201).json({
        message: "Check-in successful",
        attendance: record,
    });
});
router.post("/api/attendance/check-out", auth_1.authenticateToken, (0, auth_1.allowRoles)("EMPLOYEE"), (req, res) => {
    const today = new Date().toISOString().slice(0, 10);
    const record = store_1.attendance.find((a) => a.userId === req.user.id && a.date === today);
    if (!record || record.checkOut) {
        res.status(400).json({ message: "No active check-in found" });
        return;
    }
    record.checkOut = new Date().toISOString();
    const difference = new Date(record.checkOut).getTime() -
        new Date(record.checkIn).getTime();
    record.workingHours = Number((difference / (1000 * 60 * 60)).toFixed(2));
    res.json({
        message: "Check-out successful",
        attendance: record,
    });
});
router.get("/api/attendance/me", auth_1.authenticateToken, (0, auth_1.allowRoles)("EMPLOYEE"), (req, res) => {
    const records = store_1.attendance.filter((a) => a.userId === req.user.id);
    res.json(records);
});
router.get("/api/attendance", auth_1.authenticateToken, (0, auth_1.allowRoles)("ADMIN", "HR"), (_req, res) => {
    res.json(store_1.attendance.map((record) => ({
        ...record,
        employee: record.employee ?? undefined,
    })));
});
exports.default = router;
