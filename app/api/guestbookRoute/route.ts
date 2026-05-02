import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import guestbookModel from "@/models/guestbookModel";

export async function GET(req: Request) {
  try {
    await connectDB();
    const entries = await guestbookModel.find({}).sort({ date: -1 });
    return NextResponse.json({ success: true, data: entries });
  } catch (error) {
    return NextResponse.json({ success: false, message: "Error fetching entries" });
  }
}

export async function POST(req: Request) {
  try {
    await connectDB();
    const { name, message } = await req.json();

    if (!name || !message) {
      return NextResponse.json({ success: false, message: "Name and message are required" });
    }

    const newEntry = await guestbookModel.create({ name, message, date: Date.now() });

    return NextResponse.json({ success: true, data: newEntry });
  } catch (error) {
    return NextResponse.json({ success: false, message: "Error adding entry" });
  }
}
