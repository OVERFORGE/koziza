import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import categoryModel from "@/models/categoryModel";
import productModel from "@/models/productModel";

export async function GET() {
  await connectDB();
  
  // Auto-migration: fetch distinct categories from existing products and add them if they don't exist
  const existingProductCategories = await productModel.distinct("category");
  for (const catName of existingProductCategories) {
    if (catName) {
      const exists = await categoryModel.findOne({ name: catName });
      if (!exists) {
        await categoryModel.create({ name: catName });
      }
    }
  }

  const categories = await categoryModel.find();
  return NextResponse.json({ success: true, data: categories });
}

export async function POST(req: Request) {
  await connectDB();
  const { name } = await req.json();
  
  if (!name) return NextResponse.json({ success: false, message: "Name required" });

  const exists = await categoryModel.findOne({ name });
  if (exists) return NextResponse.json({ success: false, message: "Category already exists" });

  const newCategory = await categoryModel.create({ name });
  return NextResponse.json({ success: true, data: newCategory });
}

export async function PUT(req: Request) {
  await connectDB();
  const { id, name } = await req.json();
  
  if (!id || !name) return NextResponse.json({ success: false, message: "ID and name required" });

  const updatedCategory = await categoryModel.findByIdAndUpdate(id, { name }, { new: true });
  return NextResponse.json({ success: true, data: updatedCategory });
}

export async function DELETE(req: Request) {
  await connectDB();
  const { searchParams } = new URL(req.url);
  const id = searchParams.get('id');
  if (id) {
    await categoryModel.findByIdAndDelete(id);
    return NextResponse.json({ success: true, message: "Category deleted" });
  }
  return NextResponse.json({ success: false, message: "No ID provided" });
}
