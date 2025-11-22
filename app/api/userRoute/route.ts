import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import { registerUser, loginUser } from "@/controllers/userController";

export async function POST(req: Request) {
  await connectDB();

  const body = await req.json();
  const { action, ...data } = body;

  if (action === "register") {
    const result = await registerUser(data);
    return NextResponse.json(result);
  }

  if (action === "login") {
    const result = await loginUser(data);
    return NextResponse.json(result);
  }

  return NextResponse.json({ error: "Invalid action" });
}
