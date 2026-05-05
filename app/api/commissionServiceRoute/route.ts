import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import commissionServiceModel from "@/models/commissionServiceModel";

const DEFAULT_SERVICES = [
  { emoji: "🎀", name: "Chibi / Character Art", price: "From 80 QR", description: "Cute chibi-style character art, digital only. Includes one full-body character with simple background.", time: "3–5 days", order: 0 },
  { emoji: "💅", name: "Nail Art Design", price: "From 50 QR", description: "Custom nail art design sheet — full set of 10 nails with your chosen theme, colors, and references.", time: "2–4 days", order: 1 },
  { emoji: "🧶", name: "Crochet Pattern", price: "From 100 QR", description: "Custom crochet pattern design for any amigurumi character or item you have in mind.", time: "5–7 days", order: 2 },
  { emoji: "🌸", name: "Full Illustration", price: "From 150 QR", description: "Detailed character illustration with complex shading, detailed background, and multiple characters.", time: "7–14 days", order: 3 },
];

// GET - public: fetch all active services (with auto-seed if empty)
export async function GET() {
  await connectDB();
  const count = await commissionServiceModel.countDocuments();
  if (count === 0) {
    await commissionServiceModel.insertMany(DEFAULT_SERVICES);
  }
  const services = await commissionServiceModel.find({ isActive: true }).sort({ order: 1 });
  return NextResponse.json({ success: true, data: services });
}

// POST - admin: create or update or delete
export async function POST(req: NextRequest) {
  await connectDB();
  const body = await req.json();
  const { action } = body;

  if (action === "create") {
    const service = await commissionServiceModel.create({
      emoji: body.emoji || "🎨",
      name: body.name,
      price: body.price,
      description: body.description,
      time: body.time,
      isActive: true,
      order: body.order || 99,
    });
    return NextResponse.json({ success: true, data: service });
  }

  if (action === "update") {
    const updated = await commissionServiceModel.findByIdAndUpdate(
      body.id,
      { emoji: body.emoji, name: body.name, price: body.price, description: body.description, time: body.time, isActive: body.isActive },
      { new: true }
    );
    return NextResponse.json({ success: true, data: updated });
  }

  if (action === "delete") {
    await commissionServiceModel.findByIdAndDelete(body.id);
    return NextResponse.json({ success: true });
  }

  if (action === "get-all") {
    const services = await commissionServiceModel.find().sort({ order: 1 });
    return NextResponse.json({ success: true, data: services });
  }

  return NextResponse.json({ success: false, message: "Unknown action" }, { status: 400 });
}
