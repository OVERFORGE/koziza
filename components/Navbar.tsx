import Image from "next/image";
import React from "react";
import Link from "next/link";
export const Navbar = () => {
  return (
    <header className="absolute top-0 left-0 w-full z-50 bg-transparent">
      <div className="relative w-full">
        <Image
          src="/images/Koziza_Header.png"
          alt="Koziza"
          width={1920}
          height={500}
          className="w-full h-auto"
          priority
        />
        <nav className="hidden md:flex w-full  absolute top-4 left-4 max-w-4/12">
          <div className="bg-bbg-darkestpink px-8 py-3 rounded-2xl shadow-lg flex gap-8 text-bbg-darkpink font-medium">
            <Link href="/" className="hover:text-bbg-pink transition">
              Home
            </Link>

            <Link href="/products" className="hover:text-bbg-pink transition">
              Product
            </Link>

            <Link href="/" className="hover:text-bbg-pink transition">
              Commision
            </Link>

            <Link href="/about-me" className="hover:text-bbg-pink transition">
              About Me
            </Link>

            <Link href="/portfolio" className="hover:text-bbg-pink  transition">
              Portfolio
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
};
