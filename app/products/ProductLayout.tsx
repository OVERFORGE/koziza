"use client";

import Link from "next/link";

const categories = [
  "Sticker",
  "Pottery",
  "Crochet",
  "Illustration",
  "NailArt",
];

export default function ProductLayout({
  products,
  activeCategory,
}: {
  products: any[];
  activeCategory?: string;
}) {
  return (
    <div className="bg-bbg-pink min-h-screen px-6 md:px-20 pt-80 font-pixelatedSmall">
      <p className="text-bbg-darkestpink mb-6">
        Browse through the Product List.
      </p>

      <div className="flex flex-col md:flex-row gap-12">
        {/* LEFT FILTER */}
        <div className="flex flex-col gap-4 w-full md:w-56">
          {categories.map((cat) => {
            const isActive =
              activeCategory?.toLowerCase() === cat.toLowerCase();

            return (
              <Link
                key={cat}
                href={isActive ? "/products" : `/products/${cat}`}
                className={`border rounded px-4 py-2 transition
                  ${
                    isActive
                      ? "bg-bbg-darkpink text-bbg-darkestpink"
                      : "bg-[#FFFDEE] hover:bg-bbg-darkpink"
                  }`}
              >
                {cat}
              </Link>
            );
          })}
        </div>

        {/* PRODUCT GRID */}
        <div className="flex flex-wrap gap-6 flex-1">
          {products.map((item) => (
            <div
              key={item._id}
              className="bg-bbg-darkpink border border-bbg-darkestpink rounded-xl w-full sm:w-56 overflow-hidden hover:-translate-y-2 transition"
            >
              <Link href={`/this-product/${item._id}`}>
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-40 object-cover"
                />
              </Link>

              <div className="p-4 h-32">
                <p className="text-lg">{item.name}</p>
                <p className="text-2xl">QR {item.price}</p>
                <p className="text-sm opacity-70">{item.category}</p>
              </div>

              <div className="flex justify-between p-4">
                <button className="bg-[#FFFDEE] border px-3 py-2 text-xs rounded hover:bg-bbg-darkestpink hover:text-white transition">
                  BUY NOW
                </button>
                <button className="bg-[#FFFDEE] border px-3 py-2 text-xs rounded hover:bg-bbg-darkestpink hover:text-white transition">
                  ADD TO CART
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
