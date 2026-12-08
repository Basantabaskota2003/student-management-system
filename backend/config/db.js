import mongoose from "mongoose";

let cached =
  global._mongoose || (global._mongoose = { conn: null, promise: null });

const connectDb = async () => {
  if (cached.conn) return cached.conn;

  if (!process.env.MONGOOSE_KEY) {
    throw new Error("MONGOOSE_KEY is not set");
  }

  if (!cached.promise) {
    cached.promise = mongoose
      .connect(process.env.MONGOOSE_KEY, { serverSelectionTimeoutMS: 5000 })
      .then((m) => {
        console.log("database is connected");
        return m;
      })
      .catch((err) => {
        cached.promise = null; // allow a retry on the next request
        throw err;
      });
  }

  cached.conn = await cached.promise;
  return cached.conn;
};

export default connectDb;
