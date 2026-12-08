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
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
    credentials: true,
  }),
);

app.use(cookieParser());
app.use(express.json());

// Connect to MongoDB before any /api route runs
app.use("/api", async (req, res, next) => {
  try {
    await connectDb();
    next();
  } catch (err) {
    next(err);
  }
});

// Routes
app.use("/api/courses", courserouter);
app.use("/api/students", studentrouter);
app.use("/api/teachers", teacherrouter);
app.use("/api/auth", authroute);

app.get("/", (req, res) => {
  res.send("this is backend");
});

// Error handler LAST
app.use((err, req, res, next) => {
  console.error("Global error:", err.message);
  res.status(500).json({ message: "Internal server error" });
});

// Local development only. On Vercel the exported app is used instead.
if (!process.env.VERCEL) {
  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));
}

export default app;
