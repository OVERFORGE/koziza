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
  const body = await req.json();
  const newProduct = await productModel.create(body);
  return NextResponse.json({ success: true, data: newProduct });
}

export async function PUT(req: Request) {
  await connectDB();
  const { _id, ...updateData } = await req.json();
  const updatedProduct = await productModel.findByIdAndUpdate(_id, updateData, { new: true });
  return NextResponse.json({ success: true, data: updatedProduct });
}

export async function DELETE(req: Request) {
  await connectDB();
  const { searchParams } = new URL(req.url);
  const id = searchParams.get('id');
  if (id) {
    await productModel.findByIdAndDelete(id);
    return NextResponse.json({ success: true, message: "Product deleted" });
  }
  return NextResponse.json({ success: false, message: "No ID provided" });
}
