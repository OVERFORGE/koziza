import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import reviewModel from "@/models/reviewModel";

export async function GET(req: Request) {
  try {
    await connectDB();
    const { searchParams } = new URL(req.url);
    const productId = searchParams.get("productId");

    if (!productId) {
      // If no productId provided, return latest reviews across all products (for admin or home)
      const reviews = await reviewModel
        .find({})
        .sort({ date: -1 })
        .populate("productId", "name image price");
      return NextResponse.json({ success: true, data: reviews });
    }

    const reviews = await reviewModel
      .find({ productId })
      .sort({ date: -1 });

    const total = reviews.length;
    let average = 0;
    const ratingCounts: Record<number, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };

    if (total > 0) {
      const sum = reviews.reduce((acc, r) => {
        const rating = Math.min(5, Math.max(1, Math.round(r.rating || 5)));
        ratingCounts[rating] = (ratingCounts[rating] || 0) + 1;
        return acc + (r.rating || 5);
      }, 0);
      average = parseFloat((sum / total).toFixed(1));
    }

    return NextResponse.json({
      success: true,
      data: reviews,
      stats: {
        total,
        average,
        ratingCounts,
      },
    });
  } catch (error: any) {
    console.error("Error fetching reviews:", error);
    return NextResponse.json(
      { success: false, message: error.message || "Failed to fetch reviews" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    await connectDB();
    const body = await req.json();
    const { productId, userName, userEmail, rating, comment, image } = body;

    if (!productId || !userName || !comment) {
      return NextResponse.json(
        { success: false, message: "Product ID, Name, and Comment are required" },
        { status: 400 }
      );
    }

    const parsedRating = Number(rating) || 5;
    const validRating = Math.min(5, Math.max(1, parsedRating));

    const newReview = await reviewModel.create({
      productId,
      userName: userName.trim(),
      userEmail: userEmail ? userEmail.trim() : "",
      rating: validRating,
      comment: comment.trim(),
      image: image || "",
      likes: 0,
      date: new Date(),
    });

    return NextResponse.json({
      success: true,
      message: "Review submitted successfully! 🎀",
      data: newReview,
    });
  } catch (error: any) {
    console.error("Error creating review:", error);
    return NextResponse.json(
      { success: false, message: error.message || "Failed to submit review" },
      { status: 500 }
    );
  }
}

export async function PATCH(req: Request) {
  try {
    await connectDB();
    const body = await req.json();
    const { reviewId, action = "like" } = body;

    if (!reviewId) {
      return NextResponse.json(
        { success: false, message: "Review ID is required" },
        { status: 400 }
      );
    }

    const increment = action === "unlike" ? -1 : 1;
    const updatedReview = await reviewModel.findByIdAndUpdate(
      reviewId,
      { $inc: { likes: increment } },
      { new: true }
    );

    if (!updatedReview) {
      return NextResponse.json(
        { success: false, message: "Review not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: updatedReview,
    });
  } catch (error: any) {
    console.error("Error updating review likes:", error);
    return NextResponse.json(
      { success: false, message: error.message || "Failed to update review" },
      { status: 500 }
    );
  }
}

export async function DELETE(req: Request) {
  try {
    await connectDB();
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json(
        { success: false, message: "Review ID is required" },
        { status: 400 }
      );
    }

    const deleted = await reviewModel.findByIdAndDelete(id);
    if (!deleted) {
      return NextResponse.json(
        { success: false, message: "Review not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Review deleted successfully",
    });
  } catch (error: any) {
    console.error("Error deleting review:", error);
    return NextResponse.json(
      { success: false, message: error.message || "Failed to delete review" },
      { status: 500 }
    );
  }
}
