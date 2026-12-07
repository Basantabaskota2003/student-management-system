import express from "express";
import {
  createStudent,
  getStudents,
  getStudent,
  updateStudent,
  deleteStudent,
} from "../controllers/studentController.js";

const studentrouter = express.Router();

// CREATE
studentrouter.post("/create", createStudent);

// GET ALL
studentrouter.get("/getstudents", getStudents);

// GET SINGLE
studentrouter.get("/getstudentbyid/:id", getStudent);

// UPDATE
studentrouter.put("/updatestudentbyid/:id", updateStudent);

// DELETE
studentrouter.delete("/deletestudentbyid/:id", deleteStudent);

export default studentrouter;
