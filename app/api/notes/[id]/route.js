import { NextResponse } from "next/server";
import connectDB from "@/database/db";
import Note from "@/models/Note";

// --- DELETE REQUEST ---
export async function DELETE(request, context) {
  try {
    // FIX: params ko pehle await karo!
    const { id } = await context.params; 

    await connectDB();
    
    // Ab delete karo
    await Note.findByIdAndDelete(id);
    
    return NextResponse.json({ message: "Note Deleted" }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ message: "Error deleting" }, { status: 500 });
  }
}

// --- PUT (EDIT) REQUEST ---
export async function PUT(request, context) {
  try {
    // FIX: Yahan bhi await zaroori hai
    const { id } = await context.params; 
    
    const body = await request.json();
    const { title, description } = body;

    await connectDB();

    const updatedNote = await Note.findByIdAndUpdate(
      id, 
      { title, description }, 
      { new: true }
    );

    return NextResponse.json({ message: "Note Updated", data: updatedNote }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ message: "Error updating" }, { status: 500 });
  }
}