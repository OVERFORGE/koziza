import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import jwt from "jsonwebtoken";

import {
  placeOrder,
  userOrders,
  listOrders,
  updateStatus,
} from "@/controllers/orderController";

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

  if (action === "place") {
    return NextResponse.json(await placeOrder(data));
  }

  if (action === "userOrders") {
    return NextResponse.json(await userOrders(data));
  }

  if (action === "updateStatus") {
    return NextResponse.json(await updateStatus(data));
  }

  return NextResponse.json({ error: "Invalid action" });
}

export async function GET() {
  await connectDB();
  return NextResponse.json(await listOrders());
}
