import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import contactMessageModel from "@/models/contactMessageModel";
import commissionRequestModel from "@/models/commissionRequestModel";

export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const { name, email, message, type = "general", tier, refs, details } = await req.json();

    if (!name || !email) {
      return NextResponse.json({ success: false, message: "Name and email are required." }, { status: 400 });
    }

    if (type === "commission") {
      // Save commission request
      await commissionRequestModel.create({
        name,
        email,
        tier,
        refs,
        details,
        status: "Pending",
      });
    } else {
      // Save general contact message
      await contactMessageModel.create({
        name,
        email,
        message,
        type,
        status: "Unread",
      });
    }

    const callMeBotApiKey = process.env.CALLMEBOT_API_KEY;
    const artistNumber = process.env.ARTIST_WHATSAPP_NUMBER || "+97433377691";

    if (!callMeBotApiKey) {
      console.warn("⚠️ CALLMEBOT_API_KEY missing – skipping WhatsApp notification.");
      return NextResponse.json({ success: true, message: "Message received (no WA key)." });
    }

    const emoji = type === "commission" ? "🎨" : "💌";
    const typeLabel = type === "commission" ? "COMMISSION REQUEST" : "GENERAL QUERY";

    const waMessage = type === "commission" 
      ? `${emoji} *NEW ${typeLabel}*\n\n*Name:* ${name}\n*Email:* ${email}\n*Tier:* ${tier}\n\n*Details:*\n${details}\n\nReply to: ${email}`
      : `${emoji} *NEW ${typeLabel}*\n\n*Name:* ${name}\n*Email:* ${email}\n\n*Message:*\n${message}\n\nReply to: ${email}`;

    const url = `https://api.callmebot.com/whatsapp.php?phone=${encodeURIComponent(artistNumber)}&text=${encodeURIComponent(waMessage)}&apikey=${callMeBotApiKey}`;

    const waRes = await fetch(url);
    if (!waRes.ok) {
      console.error("CallMeBot error:", await waRes.text());
    }

    return NextResponse.json({ success: true, message: "Message sent!" });
  } catch (error) {
    console.error("Contact route error:", error);
    return NextResponse.json({ success: false, message: "Something went wrong." }, { status: 500 });
  }
}

