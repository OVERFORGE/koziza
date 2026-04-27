import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import jwt from "jsonwebtoken";

import {
  addToCart,
  removeFromCart,
  getCart,
} from "@/controllers/cartController";

export async function POST(req: Request) {
  await connectDB();

  const token = req.headers.get("token");
  let userId = null;
  if (token) {
    try {
      const decoded: any = jwt.verify(token, process.env.JWT_SECRET!);
      userId = decoded.id;
    } catch (e) {
      return NextResponse.json({ success: false, message: "Invalid token" });
    }
  }

  const body = await req.json();
  const { action, ...data } = body;
  
  if (userId) {
    data.userId = userId;
  }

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
