import React, { useEffect, useState } from "react";
import { Formik, Form, Field } from "formik";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

const CourseForm = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = Boolean(id);

  const [loading, setLoading] = useState(isEdit);
  const [teacher, setTeacher] = useState([]);
  const [initialValues, setInitialValues] = useState({
    title: "",
    description: "",
    duration: "",
    baseFee: "",
    status: "active",
  });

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

  useEffect(() => {
    if (isEdit) {
      axios
        .get(
          `https://student-management-system-olfo.vercel.app/api/courses/getcoursebyid/${id}`,
        )
        .then((res) => {
          const c = res.data;
          setInitialValues({
            title: c.title || "",
            description: c.description || "",
            duration: c.duration || "",
            baseFee: c.baseFee || "",
            status: c.status || "active",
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
                {isEdit ? "Edit Course" : "Add Course"}
              </h2>
              <p className="text-sm text-gray-500 mt-1">
                {isEdit
                  ? "Update the course information below"
                  : "Fill in the details to add a new course"}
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
                    `https://student-management-system-olfo.vercel.app/api/courses/updatecoursebyid/${id}`,
                    values,
                  );
                } else {
                  await axios.post(
                    "https://student-management-system-olfo.vercel.app/api/courses/create",
                    values,
                  );
                }
                navigate("/courses");
              } catch (error) {
                console.log(error);
              }
              if (!isEdit) resetForm();
            }}
          >
            <Form className="space-y-4 mt-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                  Title
                </label>
                <Field
                  name="title"
                  placeholder="Title"
                  className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-800 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition placeholder-gray-400"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                  Description
                </label>
                <Field
                  as="textarea"
                  name="description"
                  placeholder="Description"
                  className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-800 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition placeholder-gray-400"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                  Duration
                </label>
                <Field
                  type="number"
                  name="duration"
                  placeholder="Duration"
                  className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-800 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition placeholder-gray-400"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                  Base Fee
                </label>
                <Field
                  type="number"
                  name="baseFee"
                  placeholder="Base Fee"
                  className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-800 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition placeholder-gray-400"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                  Status
                </label>
                <Field
                  as="select"
                  name="status"
                  className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-800 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                >
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </Field>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                  Teacher
                </label>
                <Field
                  as="select"
                  name="teacher"
                  className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-800 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                >
                  <option value="">Select Teacher</option>
                  {Array.isArray(teacher) &&
                    teacher.map((item, index) => (
                      <option key={item._id || index} value={item._id}>
                        {item.name}
                      </option>
                    ))}
                </Field>
              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-semibold py-3 px-6 rounded-xl shadow-md shadow-blue-100 transition text-sm tracking-wide"
              >
                {isEdit ? "Update Course" : "Submit"}
              </button>
            </Form>
          </Formik>
        </div>
      </div>
    </div>
  );
};

export default CourseForm;
