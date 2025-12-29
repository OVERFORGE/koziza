"use client";
import Image from "next/image";
import React from "react";
import Link from "next/link";
import { useContext, useState} from "react";
import { AppContext } from "@/context/AppContext";
import LoginPopup from "./LoginPopup";
export const Navbar = () => {
  const { token, totalCartProducts, setToken ,setShowLogin,showLogin} =
    useContext(AppContext)!;
  const [toggleIcon, setToggleIcon] = useState(false);

  const logout = () => {
    localStorage.removeItem("token");
    setToken("");
    window.location.href = "/";
  };
  return (
    <header className="absolute top-0 left-0 w-full z-10 bg-transparent">
      {showLogin ? <LoginPopup setShowLogin={setShowLogin} /> : <></>}
      <div className="relative w-full">
        <Image
          src="/images/Koziza_Header.png"
          alt="Koziza"
          width={1920}
          height={500}
          className="w-full h-auto"
          priority
        />
        {!token ? (
          <button
            onClick={() => {setShowLogin(true) , console.log("Login Clicked")}}
            className="absolute top-[-8%] right-[7%] sm:top-[-3%] md:top-[0%] p-3 cursor-pointer z-10"
          >
            <Image
              className="w-7 sm:w-12 md:w-16 lg:w-20 "
              src="/images/Koziza_login.png"
              width={1920}
              height={500}
              alt=""
            />
          </button>
        ) : (
          <div
            className={`absolute top-1 sm:top-1  md:top-1  lg:top-2 xl:top-3 right-12 sm:right-20 md:right-24 lg:right-28 xl:right-36 cursor-pointer `}
            onClick={() => {
              setToggleIcon(!toggleIcon);
            }}
          >
            <Image
              className={`w-6 sm:w-10 md:w-12 lg:w-14 xl:w-16 relative z-10 cursor-pointer ${
                toggleIcon
                  ? "right-[-65%] sm:right-[-47%] md:right-[-37%] lg:right-[-38%] xl:right-[-39.5%]"
                  : ""
              } `}
              src="/images/Koziza_userIcon.png"
              alt=""
              width={1920}
              height={500}
            />
            <ul
              id="dropdownHover"
              aria-labelledby="dropdownHoverButton"
              className={`font-pixelatedSmall mt-1 px-2 py-1 sm:px-3 sm:py-2 xl:px-4 rounded-md bg-[#ffbeca] border border-[#200125] ${
                toggleIcon ? "block" : "hidden"
              } text-sm sm:text-md lg:text-lg xl:text-xl font-semibold font-mySmallFont`}
            >
              <li className=" mb-1 md:mb-2 xl:mb-3">
                <a href={"/my-orders"}>
                  <p>Orders</p>
                </a>
              </li>
              <hr />
              <li
                className="z-[999] cursor-pointer mt-1 md:mt-2 xl:mt-3"
                onClick={logout}
              >
                <p>Logout</p>
              </li>
            </ul>
          </div>
        )}
        <nav className="font-pixelatedSmall hidden md:flex w-full  absolute top-4 left-4 ">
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
