import mongoose from "mongoose";

const connectDb = async () => {
  try {
    await mongoose.connect(process.env.MONGOOSE_KEY);
    console.log("database is connected");
  } catch (error) {
    console.log("database is not connected");
    process.exit(1);
  }
};

export default connectDb;
