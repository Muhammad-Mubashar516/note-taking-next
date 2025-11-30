import mongoose from "mongoose";

// Aapka DB URL
const DATABASE_URL = 'mongodb://localhost:27017/myNewDatabase';

if (!DATABASE_URL) {
  throw new Error("Please define the DATABASE_URL environment variable");
}

// Global caching taake baar baar connection na banay (Optimization)
let cached = global.mongoose;

if (!cached) {
  cached = global.mongoose = { conn: null, promise: null };
}

async function connectDB() {
  // Agar pehle se connected hai, to wohi wapis bhej do
  if (cached.conn) {
    return cached.conn;
  }

  // Agar connect nahi hai, to connect karo
  if (!cached.promise) {
    const opts = {
      bufferCommands: false,
    };

    cached.promise = mongoose.connect(DATABASE_URL, opts).then((mongoose) => {
      console.log("Database Connected Successfully!"); // Pata chal jayega connect ho gaya
      return mongoose;
    });
  }
  cached.conn = await cached.promise;
  return cached.conn;
}

export default connectDB;