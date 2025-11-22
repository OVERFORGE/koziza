import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";

import {
  addToCart,
  removeFromCart,
  getCart,
} from "@/controllers/cartController";

export async function POST(req: Request) {
  await connectDB();

  const { action, ...data } = await req.json();

  if (action === "add") {
    const result = await addToCart(data);
    return NextResponse.json(result);
  }

  if (action === "remove") {
    const result = await removeFromCart(data);
    return NextResponse.json(result);
  }

  if (action === "get") {
    const result = await getCart(data);
    return NextResponse.json(result);
  }

  return NextResponse.json({ success: false, message: "Invalid action" });
}
