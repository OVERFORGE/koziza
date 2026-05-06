"use client";
import { WindowBox } from "@/components/WindowBox";
import { Sparkles, ArrowRight, PenTool, Loader2 } from "lucide-react";
import { useContext, useEffect, useState } from "react";
import { AppContext } from "@/context/AppContext";
import Link from "next/link";
import Image from "next/image";
import axios from "axios";

export default function Home() {
  const { products } = useContext(AppContext)!;
  const [randomProducts, setRandomProducts] = useState<any[]>([]);
  
  // Guestbook State
  const [gbEntries, setGbEntries] = useState<any[]>([]);
  const [gbName, setGbName] = useState("");
  const [gbMessage, setGbMessage] = useState("");
  const [gbLoading, setGbLoading] = useState(false);
  const [isGbFormOpen, setIsGbFormOpen] = useState(false);

  useEffect(() => {
    if (products.length > 0) {
      const shuffled = [...products].sort(() => 0.5 - Math.random());
      setRandomProducts(shuffled.slice(0, 3));
    }
  }, [products]);

  const fetchGuestbook = async () => {
    try {
      const res = await axios.get<any>("/api/guestbookRoute");
      if (res.data.success) {
        setGbEntries(res.data.data);
      }
    } catch (error) {
      console.error("Failed to load guestbook");
    }
  };

  useEffect(() => {
    fetchGuestbook();
  }, []);

  const handleGuestbookSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!gbName || !gbMessage) return;
    setGbLoading(true);
    try {
      const res = await axios.post<any>("/api/guestbookRoute", { name: gbName, message: gbMessage });
      if (res.data.success) {
        setGbName("");
        setGbMessage("");
        setIsGbFormOpen(false);
        fetchGuestbook();
      }
    } catch (error) {
      console.error("Failed to post entry");
    } finally {
      setGbLoading(false);
    }
  };

  const dbCategories = Array.from(new Set(products.map(p => p.category))).filter(Boolean);
  const CATEGORIES = [...dbCategories];

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <WindowBox title="💖 welcome to my world">
        <div className="flex flex-col md:flex-row gap-6 items-center bg-white p-4 border border-[#F4E9E7] rounded-lg">
          <div className="w-24 h-24 bg-[#F4E9E7] rounded-full  flex items-center justify-center text-[#DAADB0]">
            <Image src="/images/cruiso.png" alt="koziza" width={96} height={96} className="object-contain" />
          </div>
          <div className="flex-1 text-center md:text-left">
            <h3 className="text-xl font-bold text-[#DAADB0] mb-2">Hey, Divas!</h3>
            <p className="text-sm text-stone-500 leading-relaxed">
              Welcome to my creative space. I’m a passionate digital and traditional artist creating work inspired by my own ideas and style. This site is both my portfolio and shop! you can take a look at my work, purchase my art, or request a custom commission! Thanks for being here. 
            </p>
          </div>
        </div>
      </WindowBox>

      {/* Most Popular Section */}
      <WindowBox title="✨ most popular items">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {randomProducts.length > 0 ? randomProducts.map((product) => (
            <Link href={`/products/${product._id}`} key={product._id} className="flex flex-col items-center gap-3 bg-[#F4E9E7]/50 p-3 rounded-lg border border-[#F4E9E7] hover:border-[#DAADB0] transition-colors group text-center">
              <div className="w-full aspect-square bg-white rounded overflow-hidden flex-shrink-0 border border-dashed border-[#DAADB0] relative">
                <Image src={product.image} alt={product.name} fill sizes="200px" className="object-cover group-hover:scale-110 transition-transform" unoptimized />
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
                {i % 3 === 0 ? "🍓" : i % 3 === 1 ? "🌸" : "🎀"}
              </span>
              <span className="text-xs font-black text-stone-500 uppercase tracking-wider group-hover:text-[#DAADB0]">{category}</span>
            </Link>
          ))}
          {CATEGORIES.length === 0 && (
            <div className="col-span-full text-center py-4 text-xs font-bold text-stone-400">Loading categories...</div>
          )}
        </div>
      </WindowBox>

      {/* Guestbook Section */}
      <WindowBox title="🔖 the guestbook">
        <div className="space-y-6">
          {!isGbFormOpen ? (
            <div className="flex justify-center">
              <button 
                onClick={() => setIsGbFormOpen(true)}
                className="bg-[#F4E9E7] text-[#DAADB0] hover:bg-[#DAADB0] hover:text-white px-6 py-3 rounded-full font-bold shadow-[2px_2px_0px_#C0DBB8] text-sm active:translate-y-[1px] active:shadow-none transition-all flex items-center gap-2"
              >
                <PenTool size={16} /> Leave a cute little note!
              </button>
            </div>
          ) : (
            <form onSubmit={handleGuestbookSubmit} className="bg-[#F4E9E7]/30 p-4 rounded-xl border-2 border-dashed border-[#DAADB0] animate-in fade-in slide-in-from-top-4 duration-300">
              <div className="flex justify-between items-center mb-3">
                <h4 className="text-sm font-bold text-[#DAADB0] flex items-center gap-2">
                  <PenTool size={14} /> Sign the Guestbook!
                </h4>
                <button 
                  type="button" 
                  onClick={() => setIsGbFormOpen(false)}
                  className="text-stone-400 hover:text-[#DAADB0] text-xs font-bold transition-colors"
                >
                  Cancel
                </button>
              </div>
              <div className="space-y-3">
                <input 
                  required 
                  maxLength={30}
                  placeholder="Your Name / Alias" 
                  value={gbName}
                  onChange={(e) => setGbName(e.target.value)}
                  className="w-full bg-white border border-[#F4E9E7] px-3 py-2 rounded-md text-sm outline-none focus:border-[#DAADB0] text-stone-600 font-bold"
                />
                <textarea 
                  required 
                  maxLength={200}
                  placeholder="What's on your mind?..." 
                  value={gbMessage}
                  onChange={(e) => setGbMessage(e.target.value)}
                  className="w-full bg-white border border-[#F4E9E7] px-3 py-2 rounded-md text-sm outline-none focus:border-[#DAADB0] min-h-[80px] text-stone-500"
                />
                <button 
                  type="submit" 
                  disabled={gbLoading}
                  className="bg-[#DAADB0] text-white px-4 py-2 rounded-lg font-bold shadow-[2px_2px_0px_#C0DBB8] text-xs active:translate-y-[1px] active:shadow-none transition-all disabled:opacity-70 flex items-center gap-2"
                >
                  {gbLoading ? <Loader2 size={14} className="animate-spin" /> : "Post Note"}
                </button>
              </div>
            </form>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-h-[280px] overflow-y-auto custom-scrollbar p-2 -m-2">
            {gbEntries.map((entry, i) => (
              <div key={entry._id || i} className="bg-[#FEF9C3]/40 p-4 rounded-md shadow-sm border border-[#FEF08A] relative transform hover:-translate-y-1 transition-transform rotate-1 hover:rotate-0">
                {/* Sticky Tape Effect */}
                <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-10 h-4 bg-white/50 backdrop-blur-sm shadow-sm rotate-2"></div>
                <p className="text-sm text-stone-600 font-medium leading-relaxed italic mb-3">"{entry.message}"</p>
                <div className="flex justify-between items-center mt-auto border-t border-dashed border-[#FEF08A] pt-2">
                  <span className="text-xs font-bold text-[#DAADB0]">- {entry.name}</span>
                  <span className="text-[10px] text-stone-400">{new Date(entry.date).toLocaleDateString()}</span>
                </div>
              </div>
            ))}
            {gbEntries.length === 0 && (
              <div className="col-span-full text-center py-6 text-sm font-bold text-stone-400 border-2 border-dashed border-[#F4E9E7] rounded-xl">
                No notes yet! Be the first to sign ✨
              </div>
            )}
          </div>
        </div>
      </WindowBox>
    </div>
  );
}
