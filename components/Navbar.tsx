import Image from "next/image";
import React from "react";

export const Navbar = () => {
  return (
    <header className="absolute top-0 left-0 w-full z-50 bg-[#ffbeca]">
      <div className="relative w-full">
        <Image
          src="/images/Koziza_Header.png"
          alt="Koziza"
          width={1920}
          height={500}
          className="w-full h-auto"
          priority
        />
      </div>
    </header>
  );
};
