import { NextResponse } from 'next/server';
import Note from "@/models/Note"; // Correct Import
import connectDB from "@/database/db"; // Correct Import

export async function GET(request) {
    try {
        await connectDB(); // Await zaroori hai
        const notes = await Note.find({});
        return NextResponse.json(notes);
    } catch (err) {
        // Error user ko return karna zaroori hai
        return NextResponse.json({ error: "Error aa gaya" }, { status: 500 });
    }
} // <--- Ye bracket miss tha aapka

export async function POST(request) {
    try {
        await connectDB();
        
        // 1. Data nikalo (request.json se)
        const body = await request.json();
        
        // 2. DB me create karo
        const newNote = await Note.create(body);
        
        return NextResponse.json(newNote);
    } catch (err) {
        return NextResponse.json({ error: "Save nahi hua" }, { status: 500 });
    }
}