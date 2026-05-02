"use client";
import { WindowBox } from "@/components/WindowBox";
import { Sparkles, ArrowRight } from "lucide-react";
import { useContext, useEffect, useState } from "react";
import { AppContext } from "@/context/AppContext";
import Link from "next/link";

export default function Home() {
  const { products } = useContext(AppContext)!;
  const [randomProducts, setRandomProducts] = useState<any[]>([]);

  useEffect(() => {
    if (products.length > 0) {
      const shuffled = [...products].sort(() => 0.5 - Math.random());
      setRandomProducts(shuffled.slice(0, 3));
    }
  }, [products]);

  const dbCategories = Array.from(new Set(products.map(p => p.category))).filter(Boolean);
  const CATEGORIES = [...dbCategories];

  const posts = [
    { title: "New color palette! 🌿", date: "Today", text: "I've updated the store with a new earthy-rose theme. I hope it feels cozy and professional!" },
    { title: "Artist Alley @ AX", date: "Last week", text: "Excited to announce my booth at AX! Come say hi at H45." }
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <WindowBox title="🌿 welcome to my world">
        <div className="flex flex-col md:flex-row gap-6 items-center bg-white p-4 border border-[#F4E9E7] rounded-lg">
          <div className="w-24 h-24 bg-[#F4E9E7] rounded-full border-4 border-[#C0DBB8] flex items-center justify-center text-[#DAADB0]">
            <img src="/images/koziza_userIcon.png" alt="" />
          </div>
          <div className="flex-1 text-center md:text-left">
            <h3 className="text-xl font-bold text-[#DAADB0] mb-2">Hello there, traveler!</h3>
            <p className="text-sm text-stone-500 leading-relaxed">
              You've stumbled upon my personal corner of the internet. Here you can find my art, read my thoughts, and purchase some of my handmade creations. Feel free to stay as long as you'd like, and don't forget to sign the guestbook (or just send me a message)!
            </p>
          </div>
        </div>
      </WindowBox>

      {/* Most Popular Section */}
      <WindowBox title="✨ most popular items">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {randomProducts.length > 0 ? randomProducts.map((product) => (
            <Link href={`/products/${product._id}`} key={product._id} className="flex flex-col items-center gap-3 bg-[#F4E9E7]/50 p-3 rounded-lg border border-[#F4E9E7] hover:border-[#DAADB0] transition-colors group text-center">
              <div className="w-full aspect-square bg-white rounded overflow-hidden flex-shrink-0 border border-dashed border-[#DAADB0]">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform" />
              </div>
              <div>
                <h4 className="font-bold text-[#DAADB0] text-sm group-hover:text-[#C0DBB8] transition-colors">{product.name}</h4>
                <p className="text-xs text-stone-500 font-bold">QR {product.price}</p>
              </div>
            </Link>
          )) : (
            <div className="col-span-3 text-center py-4 text-xs font-bold text-stone-400">Loading products...</div>
          )}
        </div>
      </WindowBox>

      {/* Categories Section */}
      <WindowBox title="🛍️ shop by category">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 p-1">
          {CATEGORIES.map((category: any, i: number) => (
            <Link 
              href={`/products?category=${category}`} 
              key={i} 
              className="bg-white border-2 border-dashed border-[#F4E9E7] p-4 rounded-lg text-center hover:border-[#C0DBB8] hover:shadow-[4px_4px_0px_#F4E9E7] hover:-translate-y-1 transition-all group"
            >
              <span className="block text-2xl mb-2 group-hover:scale-110 transition-transform">
                {i % 3 === 0 ? "🍓" : i % 3 === 1 ? "🌿" : "🎀"}
              </span>
              <span className="text-xs font-black text-stone-500 uppercase tracking-wider group-hover:text-[#DAADB0]">{category}</span>
            </Link>
          ))}
          {CATEGORIES.length === 0 && (
            <div className="col-span-full text-center py-4 text-xs font-bold text-stone-400">Loading categories...</div>
          )}
        </div>
      </WindowBox>

      {/* Blog Entries */}
      <WindowBox title="📝 latest entries">
        <div className="space-y-4">
          {posts.map((post, i) => (
            <div key={i} className="bg-white p-5 rounded-lg border border-[#F4E9E7] hover:border-[#DAADB0] transition-colors shadow-sm">
              <h4 className="font-bold text-[#DAADB0] text-lg mb-1">{post.title}</h4>
              <p className="text-[11px] text-[#C0DBB8] font-bold mb-3 uppercase tracking-wider">{post.date}</p>
              <p className="text-sm text-stone-600 leading-relaxed">{post.text}</p>
              <button className="text-xs font-bold text-[#DAADB0] mt-3 hover:underline flex items-center gap-1">
                Read more <ArrowRight size={12} />
              </button>
            </div>
          ))}
        </div>
      </WindowBox>
    </div>
  );
}
