import dotenv from "dotenv";
dotenv.config();

import app from "./app";
import { connectDB } from "./config/database";
import { getJwtSecret } from "./config/jwt";

const PORT = process.env.PORT || 5000;

getJwtSecret();

// Connect to PostgreSQL
connectDB();

// 0.0.0.0 so the host's proxy (Render) can reach the service
const server = app.listen(Number(PORT), "0.0.0.0", () => {
  console.log(`====================================================`);
  console.log(`🚀 Bibhav Pokharel Portfolio Backend Server Running`);
  console.log(`📡 URL: http://localhost:${PORT}`);
  console.log(`🩺 Health: http://localhost:${PORT}/api/health`);
  console.log(`🌍 Environment: ${process.env.NODE_ENV || "development"}`);
  console.log(`====================================================`);
});

// Handle unhandled rejections
process.on("unhandledRejection", (err: unknown) => {
  console.error(
    "[Server] Unhandled Rejection:",
    err instanceof Error ? err.message : err,
  );
});

// Handle uncaught exceptions
process.on("uncaughtException", (err: unknown) => {
  console.error(
    "[Server] Uncaught Exception:",
    err instanceof Error ? err.message : err,
  );
});
