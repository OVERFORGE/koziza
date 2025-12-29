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
        <div className="w-full flex flex-wrap gap-4 gap-y-6">
          {products.map((item) => (
            <div
              key={item._id}
              className="bg-bbg-darkerpink border w-96 sm:w-48 md:w-52 lg:w-64 border-[#200125] rounded-xl overflow-hidden cursor-pointer hover:translate-y-[-10px] transition-all duration-500 "
            >
              <Link href={`/this-product/${item._id}`}>
                <img
                  src={item.image}
                  alt={item.name}
                  className=" bg-blue-50"
                />
              </Link>

              <div className="p-4 h-32">
                <p className="text-gray-900 text-lg font-medium">{item.name}</p>
                <p className="text-gray-900 text-2xl font-medium">QR {item.price}</p>
                <p className="text-gray-600 text-sm">{item.category}</p>
              </div>

              <div className="p-4 flex gap-2 justify-around">
                <button className="text-xs font-[#200125] font-medium bg-[#FFFDEE] rounded-lg py-3 px-4 border border-bbg-darkestpink hover:bg-bbg-darkestpink hover:text-[#FFFDEE] transition-all duration-500">
                  BUY NOW
                </button>
                <button className="text-xs font-[#200125] font-medium bg-[#FFFDEE] rounded-lg py-3 px-4 border border-bbg-darkestpink hover:bg-bbg-darkestpink hover:text-[#FFFDEE] transition-all duration-500">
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
