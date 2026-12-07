import React, { useEffect, useState } from "react";
import { Formik, Form, Field } from "formik";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

const TeacherForm = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = Boolean(id);
  const [course, setCourse] = useState([]);
  const [initialValues, setInitialValues] = useState({
    name: "",
    phone: "",
    email: "",
    status: "active",
    shiftTime: { start: "", end: "" },
    courses: [],
  });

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

  const [loading, setLoading] = useState(isEdit);

  useEffect(() => {
    if (isEdit) {
      axios
        .get(
          `https://student-management-system-olfo.vercel.app/api/teachers/getteacherbyid/${id}`,
        )
        .then((res) => {
          const t = res.data;
          setInitialValues({
            name: t.name || "",
            phone: t.phone || "",
            email: t.email || "",
            status: t.status || "active",
            shiftTime: {
              start: t.shiftTime?.start || "",
              end: t.shiftTime?.end || "",
            },
            courses: t.courses || [],
          });
          setLoading(false);
        })
        .catch((err) => {
          console.log(err);
          setLoading(false);
        });
    }
  }, [id]);

  if (loading) return <p className="p-6">Loading...</p>;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 py-10 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header Card */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">
                {isEdit ? "Edit Teacher" : "Add Teacher"}
              </h2>
              <p className="text-sm text-gray-500 mt-1">
                {isEdit
                  ? "Update the teacher information below"
                  : "Fill in the details to add a new teacher"}
              </p>
            </div>
            <button
              className="flex items-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium px-4 py-2 rounded-lg text-sm transition"
              onClick={() => navigate(-1)}
            >
              ← Back
            </button>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <Formik
            initialValues={initialValues}
            enableReinitialize
            onSubmit={async (values, { resetForm }) => {
              try {
                if (isEdit) {
                  await axios.put(
                    `https://student-management-system-olfo.vercel.app/api/teachers/updateteacherbyid/${id}`,
                    values,
                  );
                } else {
                  await axios.post(
                    "https://student-management-system-olfo.vercel.app/api/teachers/create",
                    values,
                  );
                }
                navigate("/teachers");
              } catch (error) {
                console.log(error);
              }
              if (!isEdit) resetForm();
            }}
          >
            <Form className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                  Name
                </label>
                <Field
                  name="name"
                  placeholder="John Smith"
                  className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-800 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition placeholder-gray-400"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                  Phone
                </label>
                <Field
                  name="phone"
                  placeholder="+1 234 567 8901"
                  className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-800 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition placeholder-gray-400"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                  Email
                </label>
                <Field
                  name="email"
                  placeholder="john@school.com"
                  className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-800 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition placeholder-gray-400"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                  Shift Start
                </label>
                <Field
                  type="time"
                  name="shiftTime.start"
                  className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-800 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                />
              </div>

              <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                Course
              </label>
              <Field
                as="select"
                name="course"
                className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-800 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition placeholder-gray-400"
              >
                <option value="">Select Course</option>
                {course.map((item) => (
                  <option key={item._id} value={item._id}>
                    {item.title}
                  </option>
                ))}
              </Field>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                  Shift End
                </label>
                <Field
                  type="time"
                  name="shiftTime.end"
                  className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-800 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-semibold py-3 px-6 rounded-xl shadow-md shadow-blue-100 transition text-sm tracking-wide"
              >
                {isEdit ? "Update Teacher" : "Submit"}
              </button>
            </Form>
          </Formik>
        </div>
      </div>
    </div>
  );
};

export default TeacherForm;
