import mongoose from "mongoose";

// Schema define kiya
const noteSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

// Logic: Agar "Note" model pehle se bana hai to wohi use karo,
// warna naya banao. (Ye Next.js ke liye zaroori hai)
const Note = mongoose.models.Note || mongoose.model("Note", noteSchema);

export default Note;