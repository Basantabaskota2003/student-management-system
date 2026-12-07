import express from "express";
import {
  createTeacher,
  getTeachers,
  getTeacher,
  updateTeacher,
  deleteTeacher,
} from "../controllers/teacherController.js";

const teacherrouter = express.Router();

// CREATE
teacherrouter.post("/create", createTeacher); // ✅ Fixed: was router.post

// GET ALL
teacherrouter.get("/getteacher", getTeachers); // ✅ Fixed: was router.get

// GET SINGLE
teacherrouter.get("/getteacherbyid/:id", getTeacher); // ✅ Fixed: was router.get

// UPDATE
teacherrouter.put("/updateteacherbyid/:id", updateTeacher); // ✅ Fixed: was router.put

// DELETE
teacherrouter.delete("/deleteteacherbyid/:id", deleteTeacher); // ✅ Fixed: was router.delete

export default teacherrouter;
