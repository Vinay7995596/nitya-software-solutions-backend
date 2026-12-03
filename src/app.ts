import express from "express";
import cors from "cors";
import { config } from "./config";
import authRouter from "./routes/auth";
import employeesRouter from "./routes/employees";
import attendanceRouter from "./routes/attendance";
import holidaysRouter from "./routes/holidays";
import leavesRouter from "./routes/leaves";

export const app = express();

app.use(
  cors({
    origin: config.clientUrls,
    credentials: true,
  })
);

app.use(express.json());

// Basic route
app.get("/", (_req, res) => {
  res.json({ message: "STACKLY HRMS API is running" });
});

// Mount all routes
app.use(authRouter);
app.use(employeesRouter);
app.use(attendanceRouter);
app.use(holidaysRouter);
app.use(leavesRouter);
