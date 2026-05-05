import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import contactMessageModel from "@/models/contactMessageModel";
import { sendContactReplyEmail } from "@/lib/notifications";

export async function GET() {
  await connectDB();
  const messages = await contactMessageModel.find().sort({ date: -1 });
  return NextResponse.json({ success: true, data: messages });
}

export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const body = await req.json();
    const { action, id, replyText, status } = body;

    if (action === "update-status") {
      const updated = await contactMessageModel.findByIdAndUpdate(id, { status }, { new: true });
      return NextResponse.json({ success: true, data: updated });
    }

    if (action === "reply") {
      const msg = await contactMessageModel.findById(id);
      if (!msg) return NextResponse.json({ success: false, message: "Message not found" }, { status: 404 });

      // Send email
      await sendContactReplyEmail(msg.email, msg.name, replyText);

      // Update DB
      msg.adminReply = replyText;
      msg.status = "Replied";
      await msg.save();

      return NextResponse.json({ success: true, data: msg });
    }

    return NextResponse.json({ success: false, message: "Unknown action" }, { status: 400 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ success: false, message: "Server error" }, { status: 500 });
  }
}
