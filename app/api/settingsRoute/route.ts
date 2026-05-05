import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import settingsModel from "@/models/settingsModel";

// GET - fetch settings by key
export async function GET(req: NextRequest) {
  try {
    await connectDB();
    const key = req.nextUrl.searchParams.get("key");
    if (!key) {
      return NextResponse.json({ success: false, message: "Key is required" }, { status: 400 });
    }
    const setting = await settingsModel.findOne({ key });
    return NextResponse.json({ success: true, data: setting ? setting.value : null });
  } catch (error) {
    return NextResponse.json({ success: false, message: "Server Error" }, { status: 500 });
  }
}

// POST - admin: update setting
export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const { key, value } = await req.json();
    if (!key || value === undefined) {
      return NextResponse.json({ success: false, message: "Key and value required" }, { status: 400 });
    }
    
    const setting = await settingsModel.findOneAndUpdate(
      { key },
      { value },
      { new: true, upsert: true }
    );
    
    return NextResponse.json({ success: true, data: setting.value });
  } catch (error) {
    return NextResponse.json({ success: false, message: "Server Error" }, { status: 500 });
  }
}
