import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import productModel from "@/models/productModel";

export async function GET() {
  await connectDB();

  const products = await productModel.find();

  return NextResponse.json(products);
}

export async function POST(req: Request) {
  await connectDB();

  const data = await req.json();

  const newProduct = await productModel.create(data);

  return NextResponse.json(newProduct);
}
