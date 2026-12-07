import dotenv from "dotenv";
dotenv.config();

import express from "express";
import connectDb from "./config/db.js";
import cors from "cors";
import courserouter from "./router/courseroute.js";
import studentrouter from "./router/studentroute.js";
import teacherrouter from "./router/teacherroute.js";
import authroute from "./router/authroute.js";
import cookieParser from "cookie-parser";

const app = express();

app.use(
  cors({
    origin: "https://student-management-system-olfo.vercel.app",
    credentials: true,
  }),
);

console.log("server started");
app.use(cookieParser());
app.use(express.json());

// ✅ Routes FIRST
app.use("/api/courses", courserouter);
app.use("/api/students", studentrouter);
app.use("/api/teachers", teacherrouter);
app.use("/api/auth", authroute);

app.get("/", (req, res) => {
  res.send("this is backend");
});

// ✅ Error handler LAST
app.use((err, req, res, next) => {
  console.error("Global error:", err.message);
  res.status(500).json({ message: "Internal server error" });
});

const startServer = async () => {
  await connectDb();
  app.listen(5000, () => {
    console.log("Server is running on port 5000");
  });
};

startServer();
