"use client";
import { WindowBox } from "@/components/WindowBox";
import { AppContext } from "@/context/AppContext";
import { Sparkles, Leaf } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { Suspense, useContext, useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

function ProductsContent() {
  const { products, addToCart } = useContext(AppContext)!;
  const searchParams = useSearchParams();
  const [shopCategory, setShopCategory] = useState('All');

  useEffect(() => {
    const categoryParam = searchParams.get('category');
    if (categoryParam) {
      setShopCategory(categoryParam);
    }
  }, [searchParams]);

  const dbCategories = Array.from(new Set(products.map(p => p.category))).filter(Boolean);
  const CATEGORIES = ['All', ...dbCategories];

  const displayedProducts = shopCategory === 'All' 
    ? products 
    : products.filter(p => p.category === shopCategory);

  const popularProducts = products.slice(0, 3);

  return (
    <>
      <WindowBox title="✨ most popular right now" className="mb-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {popularProducts.map(product => (
            <div key={product._id} className="group border-2 border-[#F4E9E7] rounded-lg p-2 bg-gradient-to-b from-white to-[#F4E9E7] hover:border-[#C0DBB8] hover:shadow-[4px_4px_0px_#F4E9E7] transition-all flex flex-col h-full relative">
              <div className="absolute -top-2 -right-2 bg-[#C0DBB8] text-white text-[10px] font-black px-2 py-1 rounded-full flex items-center gap-1 shadow-sm z-10">
                <Sparkles size={10} /> TOP
              </div>
              <Link href={`/products/${product._id}`} className="bg-white group-hover:bg-[#F4E9E7] transition-colors aspect-square rounded-md mb-2 flex items-center justify-center text-4xl group-hover:scale-105 duration-300 border border-dashed border-[#DAADB0] overflow-hidden relative">
                <Image src={product.image} alt={product.name} fill sizes="200px" className="object-cover" unoptimized />
              </Link>
              <div className="flex-1 flex flex-col justify-between text-center">
                <h4 className="font-bold text-[#DAADB0] text-xs leading-tight mb-1">{product.name}</h4>
                <span className="font-black text-stone-400 text-sm">QR {product.price}</span>
              </div>
            </div>
          ))}
        </div>
      </WindowBox>

      <WindowBox title="🛍️ complete storefront" className="mb-10">
        <div className="mb-4 pb-4 border-b-2 border-dashed border-[#F4E9E7] flex flex-col xl:flex-row justify-between items-start xl:items-center gap-4">
          <div>
            <h3 className="text-lg font-bold text-[#DAADB0] mb-1 flex items-center gap-2">Browse catalog <Leaf size={18} /></h3>
            <p className="text-xs text-stone-500">
              Handmade and packaged with love.
            </p>
          </div>
          
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map(category => (
              <button 
                key={category}
                onClick={() => setShopCategory(category)}
                className={`text-[10px] font-bold px-3 py-1.5 rounded-full uppercase tracking-wider transition-colors border ${
                  shopCategory === category 
                    ? 'bg-[#DAADB0] text-white border-[#DAADB0]' 
                    : 'bg-[#F4E9E7]/30 text-[#DAADB0] hover:bg-[#F4E9E7] border-[#F4E9E7]'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 pr-2 pb-2 max-h-[750px] overflow-y-auto custom-scrollbar">
          {displayedProducts.map(product => (
            <div key={product._id} className="group border-2 border-[#F4E9E7] rounded-lg p-3 bg-white hover:border-[#C0DBB8] hover:shadow-[4px_4px_0px_#F4E9E7] transition-all flex flex-col h-full">
              <Link href={`/products/${product._id}`} className="bg-[#F4E9E7]/30 group-hover:bg-[#F4E9E7] transition-colors aspect-square rounded-md mb-3 flex items-center justify-center text-5xl group-hover:scale-105 duration-300 overflow-hidden border border-dashed border-transparent group-hover:border-[#DAADB0] relative">
                <Image src={product.image} alt={product.name} fill sizes="300px" className="object-cover" unoptimized />
              </Link>
              
              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-[10px] uppercase font-bold text-[#C0DBB8] tracking-wider mb-1">{product.category}</p>
                  <h4 className="font-bold text-stone-600 text-sm leading-tight mb-2">{product.name}</h4>
                </div>
                
                <div className="flex items-center justify-between mt-2 pt-2 border-t border-dashed border-stone-100">
                  <span className="font-black text-[#DAADB0]">QR {product.price}</span>
                  <button 
                    onClick={() => {
                      const defaultColor = (product.hasColors && product.colors && product.colors.length > 0) ? product.colors[0].name : undefined;
                      addToCart(product._id, defaultColor);
                    }} 
                    className="bg-[#C0DBB8] text-white text-[11px] px-3 py-1.5 rounded hover:bg-[#A8C89E] transition-colors font-bold flex items-center gap-1 shadow-sm cursor-pointer z-10 active:translate-y-[1px]"
                  >
                    Add +
                  </button>
                </div>
              </div>
            </div>
          ))}
          {displayedProducts.length === 0 && (
            <div className="col-span-full text-center py-8 text-[#DAADB0] font-bold text-sm border-2 border-dashed border-[#F4E9E7] rounded-lg bg-[#F4E9E7]/30">
              No products found in this category right now! 🌸
            </div>
          )}
        </div>
      </WindowBox>
    </>
  );
}

export default function ProductsPage() {
  return (
    <Suspense fallback={<div className="text-center py-20 text-[#DAADB0] font-black">Loading shop...</div>}>
      <ProductsContent />
    </Suspense>
  );
}
