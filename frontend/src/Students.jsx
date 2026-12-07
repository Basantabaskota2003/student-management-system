import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const Students = () => {
  const navigate = useNavigate();
  const [student, setStudent] = useState([]);

  const getStudent = async () => {
    try {
      const res = await axios.get(
        "https://student-management-system-olfo.vercel.app/api/students/getstudents",
      );
      setStudent(res.data.data);
    } catch (error) {
      console.log("error");
    }
  };

  useEffect(() => {
    getStudent();
  }, []);

  const handleDelete = async (id) => {
    try {
      await axios.delete(
        `https://student-management-system-olfo.vercel.app/api/students/deletestudentbyid/${id}`,
      );
      await getStudent();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="p-6">
      <button
        className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded shadow"
        onClick={() => navigate("/add-student")}
      >
        Add Student
      </button>

      <div className="mt-6 overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left px-3 py-2 text-xs font-medium text-gray-500">
                #
              </th>
              <th className="text-left px-3 py-2 text-xs font-medium text-gray-500">
                Name
              </th>
              <th className="text-left px-3 py-2 text-xs font-medium text-gray-500">
                Status
              </th>
              <th className="text-left px-3 py-2 text-xs font-medium text-gray-500">
                Gender
              </th>
              <th className="text-left px-3 py-2 text-xs font-medium text-gray-500">
                Phone
              </th>
              <th className="text-left px-3 py-2 text-xs font-medium text-gray-500">
                Email
              </th>
              <th className="text-left px-3 py-2 text-xs font-medium text-gray-500">
                Address
              </th>
              <th className="text-left px-3 py-2 text-xs font-medium text-gray-500">
                Shift
              </th>
              <th className="text-left px-3 py-2 text-xs font-medium text-gray-500">
                Guardian
              </th>
              <th className="text-left px-3 py-2 text-xs font-medium text-gray-500">
                Enrollments
              </th>
              <th className="text-left px-3 py-2 text-xs font-medium text-gray-500">
                Payment
              </th>
              <th className="text-left px-3 py-2 text-xs font-medium text-gray-500">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {student.map((item, index) => (
              <tr
                key={index}
                className="border-b border-gray-100 hover:bg-gray-50 transition duration-200 align-top"
              >
                <td className="px-3 py-3 text-gray-600">{index + 1}</td>
                <td className="px-3 py-3 font-semibold text-gray-800 whitespace-nowrap">
                  {item.firstName} {item.lastName}
                </td>
                <td className="px-3 py-3">
                  <span
                    className={`text-xs px-2 py-1 rounded-full font-medium ${
                      item.status === "active"
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {item.status}
                  </span>
                </td>
                <td className="px-3 py-3 text-gray-600">{item.gender}</td>
                <td className="px-3 py-3 text-gray-600 whitespace-nowrap">
                  {item.phone}
                </td>
                <td className="px-3 py-3 text-gray-600 whitespace-nowrap">
                  {item.email}
                </td>
                <td className="px-3 py-3 text-gray-600">{item.address}</td>
                <td className="px-3 py-3 text-gray-600 whitespace-nowrap">
                  {item.shiftStart} - {item.shiftEnd}
                </td>
                <td className="px-3 py-3 text-gray-600 whitespace-nowrap">
                  {item.guardian}
                </td>
                <td className="px-3 py-3">
                  {item.enrollments.length > 0 ? (
                    <div className="space-y-1">
                      {item.enrollments.map((enroll, i) => (
                        <div
                          key={i}
                          className="bg-gray-50 rounded-lg px-2 py-1 border border-gray-100"
                        >
                          <p className="font-medium text-gray-700">
                            {enroll.course?.name}
                          </p>
                          <p className="text-xs text-gray-500">
                            {enroll.teacher?.name}
                          </p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <span className="text-gray-400">—</span>
                  )}
                </td>
                <td className="px-3 py-3">
                  <span className="text-xs px-2 py-1 bg-yellow-100 text-yellow-700 rounded-full font-medium">
                    {item.paymentStatus}
                  </span>
                </td>
                <td className="px-3 py-3">
                  <div className="flex gap-2">
                    <button
                      type="button"
                      className="text-xs bg-red-50 hover:bg-red-100 text-red-600 px-3 py-1.5 rounded-lg transition"
                      onClick={() => handleDelete(item._id)}
                    >
                      Delete
                    </button>
                    <button
                      type="button"
                      className="text-xs bg-blue-50 hover:bg-blue-100 text-blue-600 px-3 py-1.5 rounded-lg transition"
                      onClick={() => navigate(`/edit-student/${item._id}`)}
                    >
                      Edit
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Students;
