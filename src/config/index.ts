export const config = {
  port: process.env.PORT || 5000,
  jwtSecret: process.env.JWT_SECRET || "development_secret",
  clientUrl: process.env.CLIENT_URL || "http://localhost:5173",
  clientUrls: (process.env.CLIENT_URL?.split(',') || ["http://localhost:5173", "https://nitya-software-solutions.netlify.app"]).filter(Boolean),
  adminEmail: process.env.ADMIN_EMAIL || "admin@stackly.com",
  adminPassword: process.env.ADMIN_PASSWORD || "Admin@123",
  hrEmail: process.env.HR_EMAIL || "hr@stackly.com",
  hrPassword: process.env.HR_PASSWORD || "HR@123",
  employeeEmail: process.env.EMPLOYEE_EMAIL || "employee@stackly.com",
  employeePassword: process.env.EMPLOYEE_PASSWORD || "Emp@123",
};
