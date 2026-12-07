import mongoose from "mongoose";

const studentSchema = new mongoose.Schema(
  {
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    gender: { type: String, enum: ["male", "female"] },
    phone: String,
    email: String,
    address: String,

    status: { type: String, enum: ["active", "inactive"], default: "active" },

    shiftTime: {
      start: String,
      end: String,
    },

    enrollments: [
      {
        course: { type: mongoose.Schema.Types.ObjectId, ref: "Course" },
        teacher: { type: mongoose.Schema.Types.ObjectId, ref: "Teacher" },
      },
    ],

    guardian: String,

    paymentStatus: {
      type: String,
      enum: ["paid", "pending"],
      default: "pending",
    },
  },
  { timestamps: true },
);

export const Student = mongoose.model("Student", studentSchema);
