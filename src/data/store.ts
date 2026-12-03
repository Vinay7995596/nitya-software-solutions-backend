import bcrypt from "bcryptjs";
import { User } from "../types";
import { config } from "../config";

export const users: User[] = [];
export const attendance: any[] = [];
export const holidays: any[] = [
  { id: 1, name: "New Year", date: "2027-01-01" },
  { id: 2, name: "Republic Day", date: "2027-01-26" },
];
export const leaveRequests: any[] = [];

let nextUserId = 4;
let nextAttendanceId = 1;
let nextLeaveId = 1;

export function incrementUserId(): number {
  return nextUserId++;
}

export function incrementAttendanceId(): number {
  return nextAttendanceId++;
}

export function incrementLeaveId(): number {
  return nextLeaveId++;
}

export async function initializeUsers(): Promise<void> {
  const demoUsers = [
    {
      id: 1,
      name: "Admin User",
      email: config.adminEmail,
      plainPassword: config.adminPassword,
      role: "ADMIN" as const,
      department: "Management",
      designation : "CEO"
    },
    {
      id: 2,
      name: "HR Manager",
      email: config.hrEmail,
      plainPassword: config.hrPassword,
      role: "HR" as const,
      department: "Human Resources",
      designation : "HR Manager"
    },
    {
      id: 3,
      name: "Employee User",
      email: config.employeeEmail,
      plainPassword: config.employeePassword,
      role: "EMPLOYEE" as const,
      department: "Development",
      designation : "Software Engineer"
    },

    {
      id: 4,
      name: "HR Manager",
      email: 'vinayhr@stackly.com',
      plainPassword: 'Vinay@123',
      role: "HR" as const,
      department: "Human Resources",
      designation : "HR Manager"
    },
    {
      id: 5,
      name: "Employee User",
      email: 'shobithaemployee@stackly.com',
      plainPassword: 'Shobitha@123',
      role: "EMPLOYEE" as const,
      department: "Development",
      designation : "Software Engineer"
    },
    {
      id: 6,
      name: "Employee User",
      email: 'johnemployee@stackly.com',
      plainPassword: 'John@123',
      role: "EMPLOYEE" as const,
      department: "Development",
      designation : "Software Engineer"
    },
  ];

  for (const user of demoUsers) {
    users.push({
      id: user.id,
      name: user.name,
      email: user.email,
      password: await bcrypt.hash(user.plainPassword, 10),
      role: user.role,
      department: user.department,
      designation: user.designation,
    });
  }
}
