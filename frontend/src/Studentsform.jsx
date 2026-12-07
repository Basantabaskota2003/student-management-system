import { useEffect, useState } from "react";
import { Formik, Form, Field } from "formik";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

const StudentForm = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = Boolean(id);

  const [loading, setLoading] = useState(isEdit);
  const [course, setCourse] = useState([]);
  const [teacher, setTeacher] = useState([]);
  const [initialValues, setInitialValues] = useState({
    firstName: "",
    lastName: "",
    gender: "",
    phone: "",
    course: "",
    email: "",
    address: "",
    status: "active",
    shiftStart: "",
    shiftEnd: "",
    guardian: "",
    paymentStatus: "pending",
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

  useEffect(() => {
    if (isEdit) {
      axios
        .get(
          `https://student-management-system-olfo.vercel.app/api/students/getstudentbyid/${id}`,
        )
        .then((res) => {
          const s = res.data;
          setInitialValues({
            firstName: s.firstName || "",
            lastName: s.lastName || "",
            gender: s.gender || "",
            phone: s.phone || "",
            email: s.email || "",
            address: s.address || "",
            status: s.status || "active",
            shiftStart: s.shiftStart || "",
            shiftEnd: s.shiftEnd || "",
            guardian: s.guardian || "",
            paymentStatus: s.paymentStatus || "pending",
          });
          setLoading(false);
        })
        .catch((err) => {
          console.log(err);
          setLoading(false);
        });
    }
  }, [id]);

  const handleSubmit = async (values, { resetForm }) => {
    try {
      if (isEdit) {
        await axios.put(
          `https://student-management-system-olfo.vercel.app/api/students/updatestudentbyid/${id}`,
          values,
        );
      } else {
        await axios.post(
          "https://student-management-system-olfo.vercel.app/api/students/create",
          values,
        );
      }
      navigate("/students");
    } catch (error) {
      console.log(error);
    }
    if (!isEdit) resetForm();
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
          <p className="text-gray-500 font-medium">Loading student data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 py-10 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">
                {isEdit ? "Edit Student" : "Add New Student"}
              </h2>
              <p className="text-sm text-gray-500 mt-1">
                {isEdit
                  ? "Update the student information below"
                  : "Fill in the details to register a new student"}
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
            onSubmit={handleSubmit}
          >
            {() => (
              <Form className="space-y-6">
                <div>
                  <h3 className="text-xs font-bold text-blue-600 uppercase tracking-widest mb-4 pb-2 border-b border-gray-100">
                    Personal Information
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                        First Name
                      </label>
                      <Field
                        name="firstName"
                        placeholder="e.g. John"
                        className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-800 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition placeholder-gray-400"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                        Last Name
                      </label>
                      <Field
                        name="lastName"
                        placeholder="e.g. Doe"
                        className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-800 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition placeholder-gray-400"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                        Gender
                      </label>
                      <Field
                        as="select"
                        name="gender"
                        className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-800 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition placeholder-gray-400"
                      >
                        <option value="">Select Gender</option>
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                      </Field>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                        Phone Number
                      </label>
                      <Field
                        name="phone"
                        placeholder="e.g. +1 234 567 8901"
                        className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-800 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition placeholder-gray-400"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                        Email Address
                      </label>
                      <Field
                        name="email"
                        type="email"
                        placeholder="e.g. john@email.com"
                        className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-800 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition placeholder-gray-400"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                        Guardian Name
                      </label>
                      <Field
                        name="guardian"
                        placeholder="e.g. Jane Doe"
                        className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-800 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition placeholder-gray-400"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                        Address
                      </label>
                      <Field
                        name="address"
                        placeholder="e.g. 123 Main St, City, Country"
                        className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-800 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition placeholder-gray-400"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-xs font-bold text-blue-600 uppercase tracking-widest mb-4 pb-2 border-b border-gray-100">
                    Academic Details
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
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
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                        Teacher
                      </label>
                      <Field
                        as="select"
                        name="teacher"
                        className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-800 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition placeholder-gray-400"
                      >
                        <option value="">Select a teacher</option>
                        {Array.isArray(teacher) &&
                          teacher.map((item, index) => (
                            <option key={item._id || index} value={item._id}>
                              {item.name}
                            </option>
                          ))}
                      </Field>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                        Status
                      </label>
                      <Field
                        as="select"
                        name="status"
                        className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-800 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition placeholder-gray-400"
                      >
                        <option value="active">Active</option>
                        <option value="inactive">Inactive</option>
                      </Field>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                        Shift Start
                      </label>
                      <Field
                        name="shiftStart"
                        type="time"
                        className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-800 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition placeholder-gray-400"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                        Shift End
                      </label>
                      <Field
                        name="shiftEnd"
                        type="time"
                        className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-800 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition placeholder-gray-400"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-xs font-bold text-blue-600 uppercase tracking-widest mb-4 pb-2 border-b border-gray-100">
                    Payment
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                        Payment Status
                      </label>
                      <Field
                        as="select"
                        name="paymentStatus"
                        className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-800 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition placeholder-gray-400"
                      >
                        <option value="paid">Paid</option>
                        <option value="pending">Pending</option>
                      </Field>
                    </div>
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-semibold py-3 px-6 rounded-xl shadow-md shadow-blue-100 transition text-sm tracking-wide"
                  >
                    {isEdit ? "Update Student" : "Register Student"}
                  </button>
                </div>
              </Form>
            )}
          </Formik>
        </div>
      </div>
    </div>
  );
};

export default StudentForm;
