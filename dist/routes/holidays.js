"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const store_1 = require("../data/store");
const auth_1 = require("../middleware/auth");
const router = (0, express_1.Router)();
router.get("/api/holidays", auth_1.authenticateToken, (_req, res) => {
    res.json(store_1.holidays);
});
router.post("/api/holidays", auth_1.authenticateToken, (0, auth_1.allowRoles)("ADMIN", "HR"), (req, res) => {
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
    store_1.holidays.push(holiday);
    res.status(201).json({
        message: "Holiday added successfully",
        holiday,
    });
});
exports.default = router;
