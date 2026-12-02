"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.config = void 0;
exports.config = {
    port: process.env.PORT || 5000,
    jwtSecret: process.env.JWT_SECRET || "development_secret",
    clientUrl: process.env.CLIENT_URL || "http://localhost:5173",
    adminEmail: process.env.ADMIN_EMAIL || "admin@stackly.com",
    adminPassword: process.env.ADMIN_PASSWORD || "Admin@123",
    hrEmail: process.env.HR_EMAIL || "hr@stackly.com",
    hrPassword: process.env.HR_PASSWORD || "HR@123",
    employeeEmail: process.env.EMPLOYEE_EMAIL || "employee@stackly.com",
    employeePassword: process.env.EMPLOYEE_PASSWORD || "Emp@123",
};
