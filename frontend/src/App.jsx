import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Layout from "./Layout";
import Dashboard from "./Dashboard";
import Students from "./Students";
import Teacher from "./Teacher";
import Courses from "./Courses";
import Attendance from "./Attendance";
import StaffAttendance from "./StaffAttendance";
import Shift from "./Shift";
import Expenses from "./Expenses";
import StudentsForm from "./Studentsform";
import TeacherForm from "./Teacherform";
import CourseForm from "./Courseform";
import Register from "./Register";
import Login from "./Login";

const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem("token")
  console.log(token);
  if (!token) return <Navigate to="/login" replace />;
  return children;
};

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />

      {/* Public routes - outside Layout */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Protected routes - inside Layout */}
      <Route
        element={
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>
        }
      >
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/students" element={<Students />} />
        <Route path="/teachers" element={<Teacher />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/attendance" element={<Attendance />} />
        <Route path="/staff-attendance" element={<StaffAttendance />} />
        <Route path="/shift" element={<Shift />} />
        <Route path="/expenses" element={<Expenses />} />
        <Route path="/add-student" element={<StudentsForm />} />
        <Route path="/add-teacher" element={<TeacherForm />} />
        <Route path="/add-courses" element={<CourseForm />} />
        <Route path="/edit-student/:id" element={<StudentsForm />} />
        <Route path="/edit-teacher/:id" element={<TeacherForm />} />
        <Route path="/edit-course/:id" element={<CourseForm />} />
      </Route>
    </Routes>
  );
};

export default App;
 