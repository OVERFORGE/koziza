import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import commissionRequestModel from "@/models/commissionRequestModel";

export async function GET() {
  await connectDB();
  const requests = await commissionRequestModel.find().sort({ date: -1 });
  return NextResponse.json({ success: true, data: requests });
}

export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const body = await req.json();
    const { action, id, status } = body;

    if (action === "update-status") {
      const updated = await commissionRequestModel.findByIdAndUpdate(id, { status }, { new: true });
      return NextResponse.json({ success: true, data: updated });
    }

    return NextResponse.json({ success: false, message: "Unknown action" }, { status: 400 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ success: false, message: "Server error" }, { status: 500 });
  }
}
