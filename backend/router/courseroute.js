import express from "express";
import {
  createCourse,
  getCourses,
  getCourse,
  updateCourse,
  deleteCourse,
} from "../controllers/courseController.js";

const courserouter = express.Router();

// CREATE
courserouter.post("/create", createCourse); // ✅ Fixed: was router.post

// GET ALL
courserouter.get("/getcourse", getCourses); // ✅ Fixed: was router.get

// GET SINGLE
courserouter.get("/getcoursebyid/:id", getCourse); // ✅ Fixed: was router.get

// UPDATE
courserouter.put("/updatecoursebyid/:id", updateCourse); // ✅ Fixed: was router.put

// DELETE
courserouter.delete("/deletecoursebyid/:id", deleteCourse); // ✅ Fixed: was router.delete

export default courserouter;
