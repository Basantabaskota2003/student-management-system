import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Courses = () => {
  const navigate = useNavigate();
  const [course, setCourse] = useState([]);

  const getcourse = async () => {
    try {
      const res = await axios.get(
        "https://student-management-system-olfo.vercel.app/api/courses/getcourse",
      );
      setCourse(res.data.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getcourse();
  }, []);

  const handleDelete = async (id) => {
    try {
      await axios.delete(
        `https://student-management-system-olfo.vercel.app/api/courses/deletecoursebyid/${id}`,
      );
      getcourse();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="p-4">
      <button
        className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded shadow"
        onClick={() => navigate("/add-courses")}
      >
        Add Course
      </button>

      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors duration-200"
      >
        <span className="text-lg leading-none">←</span>
        Back
      </button>

      {course.map((item, index) => (
        <div
          key={index}
          className="bg-white border border-gray-200 rounded-lg p-4 mb-3 shadow-sm hover:shadow-md transition-shadow"
        >
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-lg font-semibold text-gray-800">
              {item.title}
            </h3>
            <span
              className={`text-xs px-2 py-1 rounded-full font-medium ${
                item.status === "active"
                  ? "bg-green-100 text-green-700"
                  : "bg-red-100 text-red-700"
              }`}
            >
              {item.status}
            </span>
          </div>
          <p className="text-gray-500 text-sm mb-3">{item.description}</p>
          <div className="flex gap-4 text-sm text-gray-600">
            <span>⏱ {item.duration} hrs</span>
            <span>💰 Rs. {item.baseFee}</span>
          </div>

          <button
            className="text-xs bg-red-50 hover:bg-red-100 text-red-600 px-3 py-1.5 rounded-lg transition"
            onClick={() => handleDelete(item._id)}
          >
            Delete
          </button>

          <button
            className="text-xs bg-blue-50 hover:bg-blue-100 text-blue-600 px-3 py-1.5 rounded-lg transition"
            onClick={() => navigate(`/edit-course/${item._id}`)}
          >
            Edit
          </button>
        </div>
      ))}
    </div>
  );
};

export default Courses;
