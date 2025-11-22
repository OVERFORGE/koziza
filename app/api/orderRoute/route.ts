import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";

import {
  placeOrder,
  userOrders,
  listOrders,
  updateStatus,
} from "@/controllers/orderController";

export async function POST(req: Request) {
  await connectDB();

  const { action, ...data } = await req.json();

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
