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
    const email = form.get("email") as string;
    const password = form.get("password") as string;

    // Check env-seeded super admin first
    if (
      email === process.env.ADMIN_EMAIL &&
      password === process.env.ADMIN_PASSWORD
    ) {
      const token = jwt.sign({ email, role: "superadmin" }, process.env.JWT_SECRET!);
      return NextResponse.json({ success: true, token });
    }

    // Check DB admins
    const adminModel = (await import("@/models/adminModel")).default;
    const dbAdmin = await adminModel.findOne({ email: email.toLowerCase() });
    if (dbAdmin && dbAdmin.password === password) {
      const token = jwt.sign({ email, role: "admin" }, process.env.JWT_SECRET!);
      return NextResponse.json({ success: true, token });
    }

    return NextResponse.json({
      success: false,
      message: "Invalid credentials",
    });
  }

  // ======================
  // CREATE NEW ADMIN
  // ======================
  if (action === "create-admin") {
    const authHeader = req.headers.get("authorization");
    const token = authHeader?.replace("Bearer ", "");
    if (!token) return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });

    try {
      jwt.verify(token, process.env.JWT_SECRET!);
    } catch {
      return NextResponse.json({ success: false, message: "Invalid token" }, { status: 401 });
    }

    const email = form.get("email") as string;
    const password = form.get("password") as string;
    if (!email || !password) {
      return NextResponse.json({ success: false, message: "Email and password required" }, { status: 400 });
    }

    const adminModel = (await import("@/models/adminModel")).default;
    const existing = await adminModel.findOne({ email: email.toLowerCase() });
    if (existing) {
      return NextResponse.json({ success: false, message: "Admin already exists" }, { status: 400 });
    }
    await adminModel.create({ email: email.toLowerCase(), password });
    return NextResponse.json({ success: true, message: "Admin created" });
  }

  // ======================
  // LIST ADMINS
  // ======================
  if (action === "list-admins") {
    const authHeader = req.headers.get("authorization");
    const token = authHeader?.replace("Bearer ", "");
    if (!token) return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
    try {
      jwt.verify(token, process.env.JWT_SECRET!);
    } catch {
      return NextResponse.json({ success: false, message: "Invalid token" }, { status: 401 });
    }
    const adminModel = (await import("@/models/adminModel")).default;
    const admins = await adminModel.find({}).select("email createdAt");
    return NextResponse.json({ success: true, data: admins });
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

    // Prefer pre-uploaded URLs from client (avoids Vercel body size limit)
    let uploadedImages: string[] = [];
    const imageUrlsRaw = form.get("imageUrls") as string | null;
    if (imageUrlsRaw) {
      try {
        const parsed = JSON.parse(imageUrlsRaw);
        if (Array.isArray(parsed)) uploadedImages = parsed;
      } catch {}
    }

    // Fallback: accept file uploads directly (works locally, may fail on Vercel for large files)
    if (uploadedImages.length === 0) {
      for (let i = 0; i < 5; i++) {
        const file = form.get(`image${i}`) as File | null;
        if (file && file.size > 0) {
          const url = await uploadToCloudinary(file);
          uploadedImages.push(url);
        }
      }
    }

    // Check for color variants
    const hasColors = form.get("hasColors") === "true";
    let colors: any[] = [];
    const colorsRaw = form.get("colors") as string | null;
    if (colorsRaw) {
      try {
        const parsed = JSON.parse(colorsRaw);
        if (Array.isArray(parsed)) colors = parsed;
      } catch {}
    }

    const primaryImage = uploadedImages[0] || (colors.length > 0 ? colors[0].image : "");
    const allImages = uploadedImages.length > 0 ? uploadedImages : colors.map((c: any) => c.image).filter(Boolean);

    if (!name || !price || !description || !category || (!primaryImage && allImages.length === 0)) {
      return NextResponse.json({
        success: false,
        message: "All fields and at least one image or color variant image are required",
      });
    }

    await productModel.create({
      name,
      price,
      description,
      image: primaryImage, // primary thumbnail
      images: allImages, // all images
      category,
      hasColors,
      colors,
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
    const products = await productModel.find({}).sort({ date: -1 });
    return NextResponse.json({ success: true, products });
  }

  // ======================
  // CHANGE PRODUCT DETAILS
  // ======================
  if (action === "change-detail") {
    const id = form.get("_id") as string;
    if (!id) {
      return NextResponse.json({ success: false, message: "Product ID is required for editing" });
    }

    const name = form.get("name") as string;
    const price = form.get("price");
    const description = form.get("description") as string;
    const category = form.get("category") as string;

    // Prefer pre-uploaded URLs from client
    let uploadedImages: string[] = [];
    const imageUrlsRaw = form.get("imageUrls") as string | null;
    if (imageUrlsRaw) {
      try {
        const parsed = JSON.parse(imageUrlsRaw);
        if (Array.isArray(parsed)) uploadedImages = parsed;
      } catch {}
    }

    // Fallback: accept file uploads directly
    if (uploadedImages.length === 0) {
      for (let i = 0; i < 5; i++) {
        const file = form.get(`image${i}`) as File | null;
        if (file && file.size > 0 && typeof file !== "string") {
          const url = await uploadToCloudinary(file);
          uploadedImages.push(url);
        }
      }
    }

    const updateData: any = {
      name,
      price: Number(price),
      description,
      category,
      date: Date.now(),
    };

    const hasColorsRaw = form.get("hasColors");
    if (hasColorsRaw !== null) {
      updateData.hasColors = hasColorsRaw === "true";
    }

    const colorsRaw = form.get("colors") as string | null;
    if (colorsRaw !== null) {
      try {
        const parsed = JSON.parse(colorsRaw);
        if (Array.isArray(parsed)) updateData.colors = parsed;
      } catch {}
    }

    if (uploadedImages.length > 0) {
      updateData.image = uploadedImages[0];
      updateData.images = uploadedImages;
    } else if (updateData.colors && updateData.colors.length > 0) {
      // If no general images provided but colors exist, ensure primary thumbnail is set
      const current = await productModel.findById(id);
      if (!current?.image && updateData.colors[0]?.image) {
        updateData.image = updateData.colors[0].image;
      }
    }

    const updated = await productModel.findByIdAndUpdate(id, updateData, { new: true });
    if (!updated) {
      return NextResponse.json({ success: false, message: "Product not found to update" });
    }

    return NextResponse.json({
      success: true,
      message: "Product updated successfully",
      product: updated,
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

  // ======================
  // ADD PORTFOLIO PROJECT
  // ======================
  if (action === "add-portfolio") {
    const portfolioModel = (await import("@/models/portfolioModel")).default;
    const categoryName = form.get("categoryName") as string;
    const slug = form.get("slug") as string;
    const projectName = form.get("projectName") as string;
    const smallDescription = form.get("smallDescription") as string || "";
    const longDescription = form.get("longDescription") as string || "";
    const videoLink = JSON.parse((form.get("videoLink") as string) || "[]");
    const subVideoLink = JSON.parse((form.get("subVideoLink") as string) || "[]");

    // Prefer pre-uploaded URL from client
    let projectImage = (form.get("projectImageUrl") as string) || "";

    // Fallback: accept file upload directly
    if (!projectImage) {
      const file = form.get("projectImage") as File | null;
      if (file && file.size > 0 && typeof file !== "string") {
        projectImage = await uploadToCloudinary(file);
      } else {
        // For seeding process passing existing path
        projectImage = form.get("projectImage") as string;
      }
    }

    if (!categoryName || !slug || !projectName || !projectImage) {
      return NextResponse.json({ success: false, message: "Missing required fields" });
    }

    await portfolioModel.create({
      categoryName, slug, projectName, projectImage, smallDescription, longDescription, videoLink, subVideoLink
    });
    return NextResponse.json({ success: true, message: "Project added" });
  }

  // ======================
  // EDIT PORTFOLIO PROJECT
  // ======================
  if (action === "edit-portfolio") {
    const portfolioModel = (await import("@/models/portfolioModel")).default;
    const id = form.get("_id");
    const categoryName = form.get("categoryName") as string;
    const slug = form.get("slug") as string;
    const projectName = form.get("projectName") as string;
    const smallDescription = form.get("smallDescription") as string || "";
    const longDescription = form.get("longDescription") as string || "";
    const videoLink = JSON.parse((form.get("videoLink") as string) || "[]");
    const subVideoLink = JSON.parse((form.get("subVideoLink") as string) || "[]");

    const updateData: any = { categoryName, slug, projectName, smallDescription, longDescription, videoLink, subVideoLink };

    // Prefer pre-uploaded URL from client
    const preUploadedUrl = form.get("projectImageUrl") as string | null;
    if (preUploadedUrl) {
      updateData.projectImage = preUploadedUrl;
    } else {
      // Fallback: accept file upload directly
      const file = form.get("projectImage") as File | null;
      if (file && file.size > 0 && typeof file !== "string") {
        updateData.projectImage = await uploadToCloudinary(file);
      }
    }

    await portfolioModel.findByIdAndUpdate(id, updateData);
    return NextResponse.json({ success: true, message: "Project updated" });
  }

  // ======================
  // DELETE PORTFOLIO PROJECT
  // ======================
  if (action === "delete-portfolio") {
    const portfolioModel = (await import("@/models/portfolioModel")).default;
    const id = form.get("id");
    await portfolioModel.findByIdAndDelete(id);
    return NextResponse.json({ success: true, message: "Project deleted" });
  }

  // ======================
  // ALL PORTFOLIO PROJECTS
  // ======================
  if (action === "all-portfolio") {
    const portfolioModel = (await import("@/models/portfolioModel")).default;
    const projects = await portfolioModel.find({}).sort({ date: -1 });
    return NextResponse.json({ success: true, projects });
  }

  // ======================
  // ALL PRODUCT REVIEWS
  // ======================
  if (action === "all-reviews") {
    const reviewModel = (await import("@/models/reviewModel")).default;
    const reviews = await reviewModel
      .find({})
      .sort({ date: -1 })
      .populate("productId", "name image price");
    return NextResponse.json({ success: true, reviews });
  }

  // ======================
  // DELETE REVIEW
  // ======================
  if (action === "delete-review") {
    const id = form.get("id");
    const reviewModel = (await import("@/models/reviewModel")).default;
    await reviewModel.findByIdAndDelete(id);
    return NextResponse.json({ success: true, message: "Review deleted" });
  }

  // INVALID
  return NextResponse.json({ success: false, message: "Invalid action" });
}
