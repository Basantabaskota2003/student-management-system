import mongoose from "mongoose";

const teacherSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    phone: String,
    email: String,
    status: { type: String, enum: ["active", "inactive"], default: "active" },

    shiftTime: {
      start: String,
      end: String,
    },

    courses: [
      {
        type: String,
      },
    ],
  },
  { timestamps: true },
);

export const Teacher = mongoose.model("Teacher", teacherSchema);
