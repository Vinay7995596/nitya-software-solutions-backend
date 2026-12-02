"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.leaveRequests = exports.holidays = exports.attendance = exports.users = void 0;
exports.incrementUserId = incrementUserId;
exports.incrementAttendanceId = incrementAttendanceId;
exports.incrementLeaveId = incrementLeaveId;
exports.initializeUsers = initializeUsers;
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const config_1 = require("../config");
exports.users = [];
exports.attendance = [];
exports.holidays = [
    { id: 1, name: "New Year", date: "2027-01-01" },
    { id: 2, name: "Republic Day", date: "2027-01-26" },
];
exports.leaveRequests = [];
let nextUserId = 4;
let nextAttendanceId = 1;
let nextLeaveId = 1;
function incrementUserId() {
    return nextUserId++;
}
function incrementAttendanceId() {
    return nextAttendanceId++;
}
function incrementLeaveId() {
    return nextLeaveId++;
}
async function initializeUsers() {
    const demoUsers = [
        {
            id: 1,
            name: "Admin User",
            email: config_1.config.adminEmail,
            plainPassword: config_1.config.adminPassword,
            role: "ADMIN",
            department: "Management",
        },
        {
            id: 2,
            name: "HR Manager",
            email: config_1.config.hrEmail,
            plainPassword: config_1.config.hrPassword,
            role: "HR",
            department: "Human Resources",
        },
        {
            id: 3,
            name: "Employee User",
            email: config_1.config.employeeEmail,
            plainPassword: config_1.config.employeePassword,
            role: "EMPLOYEE",
            department: "Development",
        },
    ];
    for (const user of demoUsers) {
        exports.users.push({
            id: user.id,
            name: user.name,
            email: user.email,
            password: await bcryptjs_1.default.hash(user.plainPassword, 10),
            role: user.role,
            department: user.department,
        });
    }
}
