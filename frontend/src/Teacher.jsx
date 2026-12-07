import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const Teacher = () => {
  const navigate = useNavigate();
  const [teacher, setTeacher] = useState([]);

  const getteacher = async () => {
    try {
      const res = await axios.get(
        "https://student-management-system-olfo.vercel.app/api/teachers/getteacher",
      );
      setTeacher(res.data.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getteacher();
  }, []);

  const handleDelete = async (id) => {
    try {
      await axios.delete(
        `https://student-management-system-olfo.vercel.app/api/teachers/deleteteacherbyid/${id}`,
      );
      await getteacher();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <div className="mb-6">
        <p className="text-xs text-gray-400 uppercase tracking-widest mb-1">
          Management
        </p>
        <h2 className="text-2xl font-medium text-gray-800">Teachers</h2>
      </div>

      <div className="flex items-center gap-2 mb-6">
        <button
          className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition"
          onClick={() => navigate("/add-teacher")}
        >
          + Add Teacher
        </button>
        <button
          onClick={() => window.history.back()}
          className="inline-flex items-center gap-2 text-sm text-gray-500 bg-gray-100 hover:bg-gray-200 px-4 py-2 rounded-lg transition"
        >
          ← Back
        </button>
      </div>

      {Array.isArray(teacher) && teacher.length > 0 ? (
        <div className="overflow-x-auto rounded-xl border border-gray-100 shadow-sm">
          <table className="min-w-full bg-white text-sm">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100 text-xs text-gray-400 uppercase tracking-wide">
                <th className="px-4 py-3 text-left font-medium">#</th>
                <th className="px-4 py-3 text-left font-medium">Teacher</th>
                <th className="px-4 py-3 text-left font-medium">Email</th>
                <th className="px-4 py-3 text-left font-medium">Phone</th>
                <th className="px-4 py-3 text-right font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {teacher.map((item, index) => (
                <tr
                  key={item._id || index}
                  className="border-b border-gray-50 hover:bg-gray-50 transition"
                >
                  <td className="px-4 py-3 text-gray-400">{index + 1}</td>

                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-emerald-50 text-emerald-700 font-medium flex items-center justify-center text-sm flex-shrink-0">
                        {item.name?.charAt(0).toUpperCase()}
                      </div>
                      <span className="font-medium text-gray-800">
                        {item.name}
                      </span>
                    </div>
                  </td>

                  <td className="px-4 py-3 text-gray-500">{item.email}</td>

                  <td className="px-4 py-3 text-gray-500">{item.phone}</td>

                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        className="inline-flex items-center gap-1.5 text-blue-600 bg-blue-50 hover:bg-blue-100 px-3 py-1.5 rounded-lg text-xs font-medium transition"
                        onClick={() => navigate(`/edit-teacher/${item._id}`)}
                      >
                        Edit
                      </button>
                      <button
                        className="inline-flex items-center gap-1.5 text-red-500 bg-red-50 hover:bg-red-100 px-3 py-1.5 rounded-lg text-xs font-medium transition"
                        onClick={() => handleDelete(item._id)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="px-4 py-3 bg-gray-50 border-t border-gray-100">
            <p className="text-xs text-gray-400">
              {teacher.length} teacher{teacher.length !== 1 ? "s" : ""} total
            </p>
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-16 text-gray-400">
          <p className="text-sm">No teachers found</p>
          <p className="text-xs mt-1">
            Click &quot;Add Teacher&quot; to get started
          </p>
        </div>
      )}
    </div>
  );
};

export default Teacher;
