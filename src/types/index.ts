export type Role = "ADMIN" | "HR" | "EMPLOYEE";

export interface User {
  id: number;
  name: string;
  email: string;
  password: string;
  role: Role;
  department: string;
  designation: string;
}

export interface AuthUser {
  id: number;
  role: Role;
}

export interface AttendanceRecord {
  id: number;
  userId: number;
  date: string;
  checkIn: string;
  checkOut: string | null;
  workingHours: number;
}

export interface Holiday {
  id: number;
  name: string;
  date: string;
}

export interface LeaveRequest {
  id: number;
  userId: number;
  fromDate: string;
  toDate: string;
  reason: string;
  status: "PENDING" | "APPROVED" | "REJECTED";
  employee?: string;
}
