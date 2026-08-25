"use client";

import { useState, useEffect } from "react";
import { WindowBox } from "@/components/WindowBox";
import { useToast } from "@/context/ToastContext";
import {
  fetchProductReviews,
  createProductReview,
  likeProductReview,
} from "@/lib/api";
import { ProductReview, ReviewStats } from "@/types/review";
import {
  Star,
  Heart,
  Image as ImageIcon,
  Send,
  Sparkles,
  Camera,
  X,
  Maximize2,
  CheckCircle,
  MessageSquareHeart,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import axios from "axios";

interface ProductReviewsProps {
  productId: string;
  productName: string;
}

export default function ProductReviews({
  productId,
  productName,
}: ProductReviewsProps) {
  const { showToast } = useToast();

  const [reviews, setReviews] = useState<ProductReview[]>([]);
  const [stats, setStats] = useState<ReviewStats>({
    total: 0,
    average: 0,
    ratingCounts: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 },
  });
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  // Form State
  const [name, setName] = useState("");
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState<number | null>(null);
  const [comment, setComment] = useState("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  // Filter State
  const [filter, setFilter] = useState<"all" | "photos">("all");

  // Modal for viewing full review image
  const [previewModalImg, setPreviewModalImg] = useState<string | null>(null);

  // Track liked review IDs locally
  const [likedReviews, setLikedReviews] = useState<Record<string, boolean>>({});

  useEffect(() => {
    loadReviews();
  }, [productId]);

  const loadReviews = async () => {
    try {
      setLoading(true);
      const res = await fetchProductReviews(productId);
      if (res.data.success) {
        setReviews(res.data.data || []);
        if (res.data.stats) {
          setStats(res.data.stats);
        }
      }
    } catch (err) {
      console.error("Failed to load reviews:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 8 * 1024 * 1024) {
      showToast("Image size must be less than 8MB", "error");
      return;
    }

    setSelectedFile(file);
    const url = URL.createObjectURL(file);
    setImagePreview(url);
  };

  const handleRemoveImage = () => {
    setSelectedFile(null);
    setImagePreview(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      showToast("Please enter your name", "error");
      return;
    }
    if (!comment.trim()) {
      showToast("Please write a review comment", "error");
      return;
    }

    setSubmitting(true);
    try {
      let uploadedImageUrl = "";

      // Upload image to Cloudinary if selected
      if (selectedFile) {
        const formData = new FormData();
        formData.append("file", selectedFile);
        const uploadRes = await axios.post<any>("/api/uploadRoute", formData);
        if (uploadRes.data.success && uploadRes.data.url) {
          uploadedImageUrl = uploadRes.data.url;
        } else {
          showToast("Failed to upload review image", "error");
          setSubmitting(false);
          return;
        }
      }

      const res = await createProductReview({
        productId,
        userName: name.trim(),
        rating,
        comment: comment.trim(),
        image: uploadedImageUrl,
      });

      if (res.data.success) {
        showToast("Thank you! Review posted with love 🎀", "success");
        setName("");
        setComment("");
        setRating(5);
        setSelectedFile(null);
        setImagePreview(null);
        setShowForm(false);
        loadReviews();
      } else {
        showToast(res.data.message || "Failed to post review", "error");
      }
    } catch (err: any) {
      showToast(err?.response?.data?.message || "Failed to submit review", "error");
    } finally {
      setSubmitting(false);
    }
  };

  const handleLike = async (reviewId: string) => {
    const isLiked = !!likedReviews[reviewId];
    const newLikedState = !isLiked;

    // Optimistic UI update
    setLikedReviews((prev) => ({ ...prev, [reviewId]: newLikedState }));
    setReviews((prev) =>
      prev.map((r) =>
        r._id === reviewId
          ? { ...r, likes: Math.max(0, r.likes + (newLikedState ? 1 : -1)) }
          : r
      )
    );

    try {
      await likeProductReview(reviewId, newLikedState ? "like" : "unlike");
    } catch (e) {
      // Revert on error
      setLikedReviews((prev) => ({ ...prev, [reviewId]: isLiked }));
      setReviews((prev) =>
        prev.map((r) =>
          r._id === reviewId
            ? { ...r, likes: Math.max(0, r.likes + (isLiked ? 1 : -1)) }
            : r
        )
      );
    }
  };

  const filteredReviews = reviews.filter((r) => {
    if (filter === "photos") return Boolean(r.image);
    return true;
  });

  const ratingPhrases: Record<number, string> = {
    1: "Needs Improvement 🥺",
    2: "It was okay 🌱",
    3: "Good & Cute! 🌸",
    4: "Loved it so much! ✨",
    5: "Absolutely Obsessed! 💖",
  };

  return (
    <div className="mt-12">
      <WindowBox title={`💬 Customer Reviews & Memories (${stats.total})`}>
        <div className="space-y-8">
          {/* Header Summary & Stats */}
          <div className="bg-[#F4E9E7]/40 border-2 border-dashed border-[#DAADB0] rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left">
              <div className="bg-white px-6 py-4 rounded-2xl border-2 border-[#DAADB0] shadow-[3px_3px_0px_#DAADB0] flex flex-col items-center justify-center shrink-0">
                <span className="text-4xl font-black text-[#DAADB0]">
                  {stats.total > 0 ? stats.average.toFixed(1) : "5.0"}
                </span>
                <div className="flex items-center gap-1 my-1">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star
                      key={s}
                      size={16}
                      className={`${
                        s <= Math.round(stats.average || 5)
                          ? "fill-[#FEF08A] text-[#DAADB0]"
                          : "text-stone-300"
                      }`}
                    />
                  ))}
                </div>
                <span className="text-[11px] font-bold text-stone-400">
                  {stats.total} {stats.total === 1 ? "review" : "reviews"}
                </span>
              </div>

              {/* Progress Bars */}
              <div className="space-y-1.5 w-48 sm:w-56 text-xs">
                {[5, 4, 3, 2, 1].map((stars) => {
                  const count = stats.ratingCounts[stars] || 0;
                  const percentage = stats.total > 0 ? (count / stats.total) * 100 : 0;
                  return (
                    <div key={stars} className="flex items-center gap-2">
                      <span className="font-bold text-stone-500 w-6 flex items-center gap-0.5">
                        {stars} <Star size={10} className="fill-[#FEF08A] text-[#DAADB0]" />
                      </span>
                      <div className="flex-1 h-2 bg-white rounded-full overflow-hidden border border-[#F4E9E7]">
                        <div
                          className="h-full bg-[#DAADB0] rounded-full transition-all duration-500"
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                      <span className="text-[10px] font-bold text-stone-400 w-4 text-right">
                        {count}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Write Review Button */}
            <button
              onClick={() => setShowForm(!showForm)}
              className="bg-[#DAADB0] text-white px-6 py-3 rounded-full font-black text-sm shadow-[3px_3px_0px_#C0DBB8] hover:translate-y-[1px] hover:shadow-[1px_1px_0px_#C0DBB8] active:translate-y-[3px] active:shadow-none transition-all flex items-center gap-2 shrink-0 cursor-pointer"
            >
              <Sparkles size={16} />
              {showForm ? "Cancel Review" : "Write a Review 🎀"}
              {showForm ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            </button>
          </div>

          {/* Review Composer Form */}
          {showForm && (
            <form
              onSubmit={handleSubmit}
              className="bg-white border-2 border-dashed border-[#DAADB0] rounded-2xl p-6 space-y-5 animate-in fade-in duration-200"
            >
              <div className="flex items-center justify-between pb-3 border-b border-dashed border-[#F4E9E7]">
                <h4 className="font-black text-[#DAADB0] text-base flex items-center gap-2">
                  <MessageSquareHeart size={20} /> Share your review for {productName}
                </h4>
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="text-stone-400 hover:text-[#DAADB0] p-1"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Star Rating Picker */}
              <div>
                <label className="block text-xs font-bold text-stone-600 mb-2">
                  How would you rate this item? *
                </label>
                <div className="flex flex-wrap items-center gap-4">
                  <div className="flex items-center gap-1.5">
                    {[1, 2, 3, 4, 5].map((star) => {
                      const isFilled = (hoverRating || rating) >= star;
                      return (
                        <button
                          key={star}
                          type="button"
                          onMouseEnter={() => setHoverRating(star)}
                          onMouseLeave={() => setHoverRating(null)}
                          onClick={() => setRating(star)}
                          className="p-1 transition-transform hover:scale-125 cursor-pointer focus:outline-none"
                          title={`${star} Star`}
                        >
                          <Star
                            size={28}
                            className={`transition-colors ${
                              isFilled
                                ? "fill-[#FEF08A] text-[#DAADB0] drop-shadow-sm"
                                : "text-stone-300"
                            }`}
                          />
                        </button>
                      );
                    })}
                  </div>
                  <span className="text-xs font-black text-[#DAADB0] bg-[#F4E9E7] px-3 py-1 rounded-full">
                    {ratingPhrases[hoverRating || rating]}
                  </span>
                </div>
              </div>

              {/* Reviewer Name */}
              <div>
                <label className="block text-xs font-bold text-stone-600 mb-1">
                  Your Name or Nickname *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Sarah K. or CutieLover"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-[#F4E9E7]/30 border border-[#F4E9E7] p-2.5 rounded-xl text-sm font-bold text-stone-700 outline-none focus:border-[#DAADB0] focus:bg-white transition-colors"
                />
              </div>

              {/* Review Textarea */}
              <div>
                <label className="block text-xs font-bold text-stone-600 mb-1">
                  Your Review & Comments *
                </label>
                <textarea
                  required
                  rows={4}
                  placeholder="Tell us what you loved about this piece, its craftsmanship, styling, or how happy you are with it! 🌸"
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  className="w-full bg-[#F4E9E7]/30 border border-[#F4E9E7] p-3 rounded-xl text-sm text-stone-700 outline-none focus:border-[#DAADB0] focus:bg-white transition-colors"
                />
              </div>

              {/* Review Photo Upload */}
              <div>
                <label className="block text-xs font-bold text-stone-600 mb-1.5 flex items-center gap-1.5">
                  <Camera size={14} className="text-[#DAADB0]" />
                  Attach a Photo (Optional)
                </label>

                {imagePreview ? (
                  <div className="relative inline-block border-2 border-[#DAADB0] rounded-xl overflow-hidden shadow-sm bg-white">
                    <img
                      src={imagePreview}
                      alt="Review preview"
                      className="w-32 h-32 object-cover"
                    />
                    <button
                      type="button"
                      onClick={handleRemoveImage}
                      className="absolute top-1.5 right-1.5 bg-red-400 text-white p-1 rounded-full hover:bg-red-500 transition-colors shadow-md cursor-pointer"
                      title="Remove photo"
                    >
                      <X size={14} />
                    </button>
                  </div>
                ) : (
                  <label className="border-2 border-dashed border-[#DAADB0] bg-[#F4E9E7]/30 hover:bg-[#F4E9E7]/60 rounded-xl p-4 flex items-center justify-center gap-2.5 text-xs font-bold text-[#DAADB0] cursor-pointer transition-colors">
                    <ImageIcon size={18} />
                    <span>Upload customer photo or styling picture</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="sr-only"
                      onChange={handleFileChange}
                    />
                  </label>
                )}
              </div>

              {/* Submit Buttons */}
              <div className="flex gap-3 pt-2">
                <button
                  type="submit"
                  disabled={submitting}
                  className="flex-1 bg-[#C0DBB8] text-white py-3 rounded-xl font-black text-sm shadow-[3px_3px_0px_#DAADB0] hover:translate-y-[1px] hover:shadow-[1px_1px_0px_#DAADB0] active:translate-y-[3px] active:shadow-none transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  <Send size={16} />
                  {submitting ? "Posting Review..." : "Post Review ✨"}
                </button>
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="bg-stone-100 text-stone-500 px-5 py-3 rounded-xl font-bold text-sm hover:bg-stone-200 transition-colors cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            </form>
          )}

          {/* Filter Bar */}
          {reviews.length > 0 && (
            <div className="flex items-center justify-between gap-4 border-b border-dashed border-[#F4E9E7] pb-4">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setFilter("all")}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                    filter === "all"
                      ? "bg-[#DAADB0] text-white shadow-[2px_2px_0px_#C0DBB8]"
                      : "bg-[#F4E9E7]/50 text-stone-600 hover:bg-[#F4E9E7]"
                  }`}
                >
                  All ({reviews.length})
                </button>
                <button
                  onClick={() => setFilter("photos")}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                    filter === "photos"
                      ? "bg-[#DAADB0] text-white shadow-[2px_2px_0px_#C0DBB8]"
                      : "bg-[#F4E9E7]/50 text-stone-600 hover:bg-[#F4E9E7]"
                  }`}
                >
                  <Camera size={12} /> With Photos (
                  {reviews.filter((r) => Boolean(r.image)).length})
                </button>
              </div>

              <span className="text-[11px] font-bold text-stone-400">
                Showing {filteredReviews.length} {filteredReviews.length === 1 ? "review" : "reviews"}
              </span>
            </div>
          )}

          {/* Reviews List */}
          {loading ? (
            <div className="text-center py-12 text-[#DAADB0] font-bold animate-pulse flex flex-col items-center gap-2">
              <Sparkles size={28} />
              <span>Loading reviews & comments...</span>
            </div>
          ) : filteredReviews.length === 0 ? (
            <div className="text-center py-12 bg-[#F4E9E7]/30 border-2 border-dashed border-[#F4E9E7] rounded-2xl p-6">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-3xl mx-auto mb-3 shadow-sm border border-[#F4E9E7]">
                🎀
              </div>
              <h4 className="font-black text-[#DAADB0] text-base mb-1">
                {filter === "photos" ? "No photo reviews yet!" : "No reviews yet!"}
              </h4>
              <p className="text-xs text-stone-500 font-bold mb-4">
                Be the first to share your thoughts and photos of this handmade piece!
              </p>
              {!showForm && (
                <button
                  onClick={() => setShowForm(true)}
                  className="bg-[#C0DBB8] text-white px-5 py-2.5 rounded-full font-bold text-xs shadow-[2px_2px_0px_#DAADB0] hover:translate-y-[1px] hover:shadow-none transition-all inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Sparkles size={14} /> Write the First Review
                </button>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredReviews.map((rev) => {
                const isLiked = !!likedReviews[rev._id];
                const reviewDate = rev.date
                  ? new Date(rev.date).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })
                  : "";

                return (
                  <div
                    key={rev._id}
                    className="bg-white border-2 border-[#F4E9E7] hover:border-[#DAADB0]/50 p-5 rounded-2xl flex flex-col justify-between gap-4 transition-all shadow-sm group"
                  >
                    <div>
                      {/* Reviewer Header */}
                      <div className="flex items-start justify-between gap-2 mb-2.5">
                        <div className="flex items-center gap-2.5">
                          {/* Avatar Circle */}
                          <div className="w-9 h-9 rounded-full bg-[#DAADB0]/15 text-[#DAADB0] font-black text-sm flex items-center justify-center border border-[#DAADB0]/30 shrink-0">
                            {rev.userName.charAt(0).toUpperCase()}
                          </div>
                          <div>
                            <div className="flex items-center gap-1.5">
                              <span className="font-black text-stone-700 text-sm">
                                {rev.userName}
                              </span>
                              <span className="text-[10px] bg-[#C0DBB8]/20 text-[#6B9062] font-bold px-1.5 py-0.5 rounded-md flex items-center gap-0.5">
                                <CheckCircle size={10} /> Fan
                              </span>
                            </div>
                            <span className="text-[10px] text-stone-400 font-bold block">
                              {reviewDate}
                            </span>
                          </div>
                        </div>

                        {/* Stars */}
                        <div className="flex items-center gap-0.5 bg-[#FEF9C3]/50 px-2 py-1 rounded-lg border border-[#FEF08A] shrink-0">
                          {[1, 2, 3, 4, 5].map((s) => (
                            <Star
                              key={s}
                              size={12}
                              className={`${
                                s <= rev.rating
                                  ? "fill-[#FEF08A] text-[#DAADB0]"
                                  : "text-stone-200"
                              }`}
                            />
                          ))}
                        </div>
                      </div>

                      {/* Comment text */}
                      <p className="text-xs text-stone-600 leading-relaxed font-medium whitespace-pre-wrap">
                        {rev.comment}
                      </p>

                      {/* Attached Review Photo */}
                      {rev.image && (
                        <div className="mt-3">
                          <div
                            onClick={() => setPreviewModalImg(rev.image!)}
                            className="relative w-24 h-24 rounded-xl border-2 border-[#DAADB0] overflow-hidden bg-stone-50 cursor-pointer group/img shadow-sm hover:scale-105 transition-transform"
                          >
                            <img
                              src={rev.image}
                              alt="Customer review photo"
                              className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-black/20 opacity-0 group-hover/img:opacity-100 transition-opacity flex items-center justify-center text-white">
                              <Maximize2 size={16} />
                            </div>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Footer Actions */}
                    <div className="flex items-center justify-between pt-3 border-t border-dashed border-[#F4E9E7] text-xs">
                      <button
                        onClick={() => handleLike(rev._id)}
                        className={`flex items-center gap-1.5 px-3 py-1 rounded-full font-bold transition-all cursor-pointer text-[11px] ${
                          isLiked
                            ? "bg-[#DAADB0] text-white shadow-sm scale-105"
                            : "bg-[#F4E9E7]/40 text-stone-500 hover:bg-[#DAADB0]/10 hover:text-[#DAADB0]"
                        }`}
                      >
                        <Heart
                          size={13}
                          className={`${isLiked ? "fill-white text-white" : ""}`}
                        />
                        <span>{rev.likes || 0}</span>
                      </button>

                      <span className="text-[10px] text-stone-400 italic">
                        Verified Review ✨
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </WindowBox>

      {/* Enlarged Photo Modal */}
      {previewModalImg && (
        <div
          onClick={() => setPreviewModalImg(null)}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-lg w-full bg-white rounded-2xl border-4 border-[#DAADB0] p-3 shadow-2xl overflow-hidden"
          >
            <div className="flex justify-between items-center pb-2 mb-2 border-b border-dashed border-[#F4E9E7]">
              <span className="text-xs font-bold text-[#DAADB0] flex items-center gap-1.5">
                <Camera size={14} /> Customer Review Photo
              </span>
              <button
                onClick={() => setPreviewModalImg(null)}
                className="p-1 text-stone-400 hover:text-stone-700 rounded-full hover:bg-stone-100"
              >
                <X size={18} />
              </button>
            </div>
            <div className="rounded-xl overflow-hidden max-h-[70vh] flex items-center justify-center bg-stone-100">
              <img
                src={previewModalImg}
                alt="Enlarged review"
                className="w-full h-full object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
