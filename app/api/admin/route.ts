import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import productModel from "@/models/productModel";
import jwt from "jsonwebtoken";
import { v2 as cloudinary } from "cloudinary";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_SECRET_KEY,
});

export async function POST(req: Request) {
  await connectDB();

  const form = await req.formData();
  const action = form.get("action");

  // ======================
  // ADMIN LOGIN
  // ======================
  if (action === "login") {
    const email = form.get("email");
    const password = form.get("password");

    if (
      email === process.env.ADMIN_EMAIL &&
      password === process.env.ADMIN_PASSWORD
    ) {
      const token = jwt.sign(email + password, process.env.JWT_SECRET!);

      return NextResponse.json({ success: true, token });
    }

    return NextResponse.json({
      success: false,
      message: "Invalid credentials",
    });
  }

  async function uploadToCloudinary(file: File): Promise<string> {
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    return new Promise((resolve, reject) => {
      const upload = cloudinary.uploader.upload_stream(
        { folder: "koziza" },
        (err, result) => {
          if (err) reject(err);
          else resolve((result as any).secure_url);
        }
      );
      upload.end(buffer);
    });
  }

  // ======================
  // ADD PRODUCT
  // ======================
  if (action === "add-product") {
    const name = form.get("name");
    const price = form.get("price");
    const description = form.get("description");
    const category = form.get("category");

    let uploadedImages: string[] = [];
    for (let i = 0; i < 5; i++) {
      const file = form.get(`image${i}`) as File | null;
      if (file && file.size > 0) {
        const url = await uploadToCloudinary(file);
        uploadedImages.push(url);
      }
    }

    if (!name || !price || !description || !category || uploadedImages.length === 0) {
      return NextResponse.json({
        success: false,
        message: "All fields and at least one image are required",
      });
    }

    await productModel.create({
      name,
      price,
      description,
      image: uploadedImages[0], // primary thumbnail
      images: uploadedImages, // all images
      category,
      date: Date.now(),
    } as any);

    return NextResponse.json({
      success: true,
      message: "Product added successfully",
    });
  }

  // ======================
  // ALL PRODUCTS
  // ======================
  if (action === "all-products") {
    const products = await productModel.find({}).select("-date");
    return NextResponse.json({ success: true, products });
  }

  // ======================
  // CHANGE PRODUCT DETAILS
  // ======================
  if (action === "change-detail") {
    const id = form.get("_id");
    const name = form.get("name");
    const price = form.get("price");
    const description = form.get("description");
    const category = form.get("category");

    let uploadedImages: string[] = [];
    for (let i = 0; i < 5; i++) {
      const file = form.get(`image${i}`) as File | null;
      if (file && file.size > 0 && typeof file !== "string") {
        const url = await uploadToCloudinary(file);
        uploadedImages.push(url);
      }
    }

    const updateData: any = {
      name,
      price,
      description,
      category,
      date: Date.now(),
    };

    if (uploadedImages.length > 0) {
      updateData.image = uploadedImages[0];
      updateData.images = uploadedImages;
    }

    await productModel.findByIdAndUpdate(id, updateData);

    return NextResponse.json({
      success: true,
      message: "Product updated",
    });
  }

  // ======================
  // DELETE PRODUCT
  // ======================
  if (action === "delete-product") {
    const id = form.get("id");
    await productModel.findByIdAndDelete(id);

    return NextResponse.json({
      success: true,
      message: "Product deleted",
    });
  }
  // ======================
  // DELETE GUESTBOOK ENTRY
  // ======================
  if (action === "delete-guestbook") {
    const id = form.get("id");
    const guestbookModel = (await import("@/models/guestbookModel")).default;
    await guestbookModel.findByIdAndDelete(id);

    return NextResponse.json({
      success: true,
      message: "Entry deleted",
    });
  }

  // INVALID
  return NextResponse.json({ success: false, message: "Invalid action" });
}
