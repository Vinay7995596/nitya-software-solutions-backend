"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const store_1 = require("../data/store");
const auth_1 = require("../middleware/auth");
const router = (0, express_1.Router)();
router.get("/api/employees", auth_1.authenticateToken, (0, auth_1.allowRoles)("ADMIN", "HR"), (_req, res) => {
    res.json(store_1.users.map(({ password, ...user }) => user));
});
router.post("/api/employees", auth_1.authenticateToken, (0, auth_1.allowRoles)("ADMIN", "HR"), async (req, res) => {
    const { name, email, password, department } = req.body;
    if (!name || !email || !password || !department) {
        res.status(400).json({ message: "All employee fields are required" });
        return;
    }
    if (store_1.users.some((u) => u.email === email)) {
        res.status(409).json({ message: "Email already exists" });
        return;
    }
    const newUser = {
        id: (0, store_1.incrementUserId)(),
        name,
        email,
        password: await bcryptjs_1.default.hash(password, 10),
        role: "EMPLOYEE",
        department,
    };
    store_1.users.push(newUser);
    const { password: _, ...employee } = newUser;
    res.status(201).json({
        message: "Employee created successfully",
        employee,
    });
});
exports.default = router;
