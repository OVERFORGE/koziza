"use client";

import { useContext } from "react";
import { AppContext } from "@/context/AppContext";
import { WindowBox } from "@/components/WindowBox";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, Plus, Leaf } from "lucide-react";
import Link from "next/link";

export default function ProductDetailPage() {
  const { id } = useParams();
  const { products, addToCart } = useContext(AppContext)!;
  const router = useRouter();

  // Handle case where products are still loading
  if (products.length === 0) {
    return (
      <WindowBox title="🌿 loading product...">
        <div className="flex justify-center py-20 text-[#DAADB0] animate-pulse">
          <Leaf size={48} />
        </div>
      </WindowBox>
    );
  }

  const product = products.find(p => p._id === id);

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

  return (
    <div className="space-y-6">
      <Link href="/products" className="inline-flex items-center gap-2 text-xs font-bold text-[#DAADB0] hover:text-[#C0DBB8] transition-colors bg-white px-4 py-2 rounded-full border-2 border-dashed border-[#F4E9E7] shadow-sm">
        <ArrowLeft size={14} /> Back to Shop
      </Link>
      
      <WindowBox title={`🛍️ product details: ${product.name.toLowerCase()}`}>
        <div className="flex flex-col md:flex-row gap-8">
          
          {/* Image Gallery area */}
          <div className="w-full md:w-1/2">
            <div className="bg-[#F4E9E7]/30 rounded-xl border-2 border-dashed border-[#F4E9E7] p-2 aspect-square flex items-center justify-center overflow-hidden">
              <img src={product.image} alt={product.name} className="w-full h-full object-cover rounded-lg" />
            </div>
          </div>

          {/* Details area */}
          <div className="w-full md:w-1/2 flex flex-col justify-between py-2">
            <div>
              <span className="inline-block bg-[#C0DBB8] text-white text-[10px] uppercase font-bold tracking-wider px-3 py-1 rounded-full mb-3">
                {product.category}
              </span>
              <h2 className="text-3xl font-black text-[#DAADB0] mb-2 leading-tight">
                {product.name}
              </h2>
              <p className="text-2xl font-black text-stone-600 mb-6">
                QR {product.price}
              </p>
              
              <div className="prose prose-sm text-stone-500 mb-8">
                <p>{product.description || "A beautiful handmade item perfect for your collection. Made with love and care!"}</p>
              </div>

              <div className="bg-[#F4E9E7]/50 rounded-lg p-4 border border-[#F4E9E7] space-y-2 mb-8">
                <p className="text-xs text-stone-600 flex justify-between"><span className="font-bold text-[#DAADB0]">Shipping:</span> Free on orders over $30!</p>
                <p className="text-xs text-stone-600 flex justify-between"><span className="font-bold text-[#DAADB0]">Returns:</span> 14-day policy.</p>
              </div>
            </div>

            <button 
              onClick={() => addToCart(product._id)}
              className="w-full bg-[#DAADB0] text-white py-4 rounded-xl font-black text-lg flex items-center justify-center gap-2 shadow-[4px_4px_0px_#C0DBB8] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_#C0DBB8] active:translate-y-[4px] active:shadow-none transition-all cursor-pointer"
            >
              Add to Cart <Plus size={20} />
            </button>
          </div>
          
        </div>
      </WindowBox>
    </div>
  );
}
