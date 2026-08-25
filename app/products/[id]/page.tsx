"use client";

import { useState, useEffect, useContext, useRef } from "react";
import { AppContext } from "@/context/AppContext";
import { WindowBox } from "@/components/WindowBox";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, Plus, Leaf } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import ProductReviews from "@/components/ProductReviews";

export default function ProductDetailPage() {
  const { id } = useParams();
  const { products, addToCart } = useContext(AppContext)!;
  const router = useRouter();

  const product = products.find(p => p._id === id);

  const productColors = (product?.hasColors && product?.colors) ? product.colors : [];
  const [selectedColor, setSelectedColor] = useState<string | null>(null);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [zoomStyle, setZoomStyle] = useState({});

  // Initialize selectedColor and image once product is loaded
  useEffect(() => {
    if (product && product.hasColors && product.colors && product.colors.length > 0) {
      if (!selectedColor) {
        setSelectedColor(product.colors[0].name);
        if (product.colors[0].image) {
          setSelectedImage(product.colors[0].image);
        }
      }
    }
  }, [product]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setZoomStyle({
      transformOrigin: `${x}% ${y}%`,
      transform: "scale(2.5)",
    });
  };

  const handleMouseLeave = () => {
    setZoomStyle({ transform: "scale(1)", transformOrigin: "center center" });
  };

  if (products.length === 0) {
    return (
      <WindowBox title="🌸 loading product...">
        <div className="flex justify-center py-20 text-[#DAADB0] animate-pulse">
          <Leaf size={48} />
        </div>
      </WindowBox>
    );
  }

  if (!product) {
    return (
      <WindowBox title="⚠️ not found">
        <div className="text-center py-16">
          <h3 className="text-xl font-bold text-[#DAADB0] mb-4">Product not found</h3>
          <button onClick={() => router.back()} className="text-sm font-bold text-[#C0DBB8] hover:underline">
            Go back to shop
          </button>
        </div>
      </WindowBox>
    );
  }

  const colorImages = productColors.map(c => c.image).filter(Boolean);
  const rawImages = (product.images && product.images.length > 0) ? product.images : (product.image ? [product.image] : []);
  const allImages = Array.from(new Set([...colorImages, ...rawImages])).filter(Boolean);
  const images = allImages.length > 0 ? allImages : [product.image || ""];
  const activeImage = selectedImage || (productColors[0]?.image) || images[0];

  return (
    <div className="space-y-6">
      <Link href="/products" className="inline-flex items-center gap-2 text-xs font-bold text-[#DAADB0] hover:text-[#C0DBB8] transition-colors bg-white px-4 py-2 rounded-full border-2 border-dashed border-[#F4E9E7] shadow-sm">
        <ArrowLeft size={14} /> Back to Shop
      </Link>

      <WindowBox title={`🛍️ product details: ${product.name.toLowerCase()}`}>
        <div className="flex flex-col md:flex-row gap-8">

          {/* Image Gallery area */}
          <div className="w-full md:w-1/2 flex flex-col gap-4">
            {/* Main Image with Zoom */}
            <div
              className="bg-white rounded-xl border-2 border-[#F4E9E7] aspect-square overflow-hidden relative cursor-zoom-in group"
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
            >
              <div
                className="w-full h-full bg-center bg-no-repeat transition-transform duration-200 ease-out"
                style={{
                  backgroundImage: `url(${activeImage})`,
                  backgroundSize: 'contain',
                  ...zoomStyle
                }}
              />
            </div>

            {/* Thumbnails */}
            {images.length > 1 && (
              <div className="flex gap-4 overflow-x-auto pb-2 custom-scrollbar">
                {images.map((img: string, idx: number) => {
                  const isMatchingActive = activeImage === img;
                  return (
                    <button
                      key={idx}
                      onClick={() => {
                        setSelectedImage(img);
                        const matchedVariant = productColors.find(c => c.image === img);
                        if (matchedVariant) {
                          setSelectedColor(matchedVariant.name);
                        }
                      }}
                      className={`shrink-0 w-20 h-20 rounded-lg border-2 overflow-hidden transition-all relative ${isMatchingActive ? 'border-[#DAADB0] shadow-[2px_2px_0px_#DAADB0]' : 'border-[#F4E9E7] opacity-60 hover:opacity-100 hover:border-[#C0DBB8]'}`}
                    >
                      <Image src={img} alt={`Thumbnail ${idx}`} fill sizes="80px" className="object-cover" unoptimized />
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Details area */}
          <div className="w-full md:w-1/2 flex flex-col justify-between py-2">
            <div>
              <span className="inline-block bg-[#C0DBB8] text-white text-[10px] uppercase font-bold tracking-wider px-3 py-1 rounded-full mb-3 shadow-[2px_2px_0px_#DAADB0]">
                {product.category}
              </span>
              <h2 className="text-3xl md:text-4xl font-black text-[#DAADB0] mb-2 leading-tight">
                {product.name}
              </h2>
              <p className="text-2xl font-black text-stone-600 mb-6">
                QR {product.price}
              </p>

              {/* Color Variants Picker */}
              {product.hasColors && productColors.length > 0 && (
                <div className="mb-6 bg-[#F4E9E7]/30 p-4 rounded-xl border border-dashed border-[#DAADB0]">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold text-stone-600 flex items-center gap-1.5">
                      <span>Color:</span>
                      <span className="text-[#DAADB0] font-black">{selectedColor || productColors[0].name}</span>
                    </span>
                    <span className="text-[10px] text-stone-400 font-bold uppercase tracking-wider">
                      {productColors.length} {productColors.length === 1 ? "Option" : "Options"}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-2.5">
                    {productColors.map((c, idx) => {
                      const isSelected = (selectedColor || productColors[0].name) === c.name;
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => {
                            setSelectedColor(c.name);
                            if (c.image) setSelectedImage(c.image);
                          }}
                          className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all border-2 cursor-pointer ${
                            isSelected
                              ? "border-[#DAADB0] bg-white text-[#DAADB0] shadow-[2px_2px_0px_#DAADB0] scale-105"
                              : "border-[#F4E9E7] bg-white/80 text-stone-600 hover:border-[#DAADB0]/50"
                          }`}
                        >
                          <span
                            className="w-3.5 h-3.5 rounded-full border border-stone-200 shrink-0 shadow-inner"
                            style={{ backgroundColor: c.colorCode || "#DAADB0" }}
                          />
                          <span>{c.name}</span>
                          {isSelected && <span className="text-[10px]">✨</span>}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              <div className="prose prose-sm text-stone-500 mb-8 bg-[#F4E9E7]/30 p-4 rounded-xl border border-dashed border-[#F4E9E7]">
                <p className="whitespace-pre-wrap">{product.description || "A beautiful handmade item perfect for your collection. Made with love and care!"}</p>
              </div>

            </div>

            <button
              onClick={() => {
                const chosenColor = (product.hasColors && productColors.length > 0)
                  ? (selectedColor || productColors[0].name)
                  : undefined;
                addToCart(product._id, chosenColor);
              }}
              className="w-full bg-[#DAADB0] text-white py-4 rounded-xl font-black text-lg flex items-center justify-center gap-2 shadow-[4px_4px_0px_#C0DBB8] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_#C0DBB8] active:translate-y-[4px] active:shadow-none transition-all cursor-pointer"
            >
              Add to Cart <Plus size={20} />
            </button>
          </div>

        </div>
      </WindowBox>

      {/* Customer Reviews & Comments Section */}
      <ProductReviews productId={product._id} productName={product.name} />
    </div>
  );
}
