"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.app = void 0;
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const config_1 = require("./config");
const auth_1 = __importDefault(require("./routes/auth"));
const employees_1 = __importDefault(require("./routes/employees"));
const attendance_1 = __importDefault(require("./routes/attendance"));
const holidays_1 = __importDefault(require("./routes/holidays"));
const leaves_1 = __importDefault(require("./routes/leaves"));
exports.app = (0, express_1.default)();
exports.app.use((0, cors_1.default)({
    origin: config_1.config.clientUrl,
}));
exports.app.use(express_1.default.json());
// Basic route
exports.app.get("/", (_req, res) => {
    res.json({ message: "STACKLY HRMS API is running" });
});
// Mount all routes
exports.app.use(auth_1.default);
exports.app.use(employees_1.default);
exports.app.use(attendance_1.default);
exports.app.use(holidays_1.default);
exports.app.use(leaves_1.default);
