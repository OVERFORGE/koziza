"use client";
import React, { useContext } from 'react';
import { Heart, ShoppingBag, Palette, MessageCircle, PenTool, BookOpen, Flower, User, Leaf, Sparkles, Camera, MessageSquare, PlaySquare, Link as LinkIcon } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { UserWidget } from './UserWidget';
import { WindowBox } from './WindowBox';
import LoginPopup from './LoginPopup';
import { AppContext } from '@/context/AppContext';

const INTERESTS = {
  "General": "drawing ♡ coding ✧ web design ✧ making cute things ♡ sleeping zZz",
  "Aesthetics": "pastel, y2k, soft girl, retro web, magical girl",
  "Tools": "procreate, clip studio paint, yarn & hook, html/css",
};

export const MainLayout = ({ children }: { children: React.ReactNode }) => {
  const pathname = usePathname();
  const { showLogin } = useContext(AppContext)!;

  const bgStyle = {
    backgroundColor: '#F4E9E7',
    backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 50 50' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M25 39.7l-.6-.5C11.5 28.7 8 25 8 19c0-5 4-9 9-9 4.1 0 6.4 2.3 8 4.1 1.6-1.8 3.9-4.1 8-4.1 5 0 9 4 9 9 0 6-3.5 9.7-16.4 20.2l-.6.5z' fill='%23DAADB0' fill-opacity='0.2'/%3E%3C/svg%3E")`,
    animation: 'bgScroll 8s linear infinite',
  };

  const navItems = [
    { id: '/', label: 'Home', icon: Heart },
    { id: '/products', label: 'Shop', icon: ShoppingBag },
    { id: '/commissions', label: 'Commissions', icon: PenTool },
    { id: '/portfolio', label: 'Portfolio', icon: BookOpen },
    { id: '/gallery', label: 'Gallery', icon: Palette },
  ];

  return (
    <div className="min-h-screen font-sans text-stone-600 relative pb-12 overflow-x-hidden" style={bgStyle}>
      {showLogin && <LoginPopup />}

      {/* MARQUEE - Sage Green */}
      <div className="bg-[#C0DBB8] text-white py-1 border-b-2 border-white overflow-hidden whitespace-nowrap text-[11px] font-bold tracking-widest">
        <div className="inline-block animate-[marquee_25s_linear_infinite]">
          ✧･ﾟ: *✧･ﾟ:* WELCOME TO MY SHOP AND PORTFOLIO *:･ﾟ✧*:･ﾟ✧ NEW STICKERS AVAILABLE NOW 🌿 FREE SHIPPING ON ORDERS OVER $30 ♡ THANK YOU FOR SUPPORTING MY ART! ♡
        </div>
      </div>

      <div className="max-w-6xl mx-auto p-4 md:p-8">
        
        {/* Top Controls: User Login & Cart placed under marquee aligned to right */}
        <div className="flex justify-end mb-4">
          <UserWidget />
        </div>

        {/* HEADER / NAVIGATION */}
        <header className="mb-8 flex flex-col md:flex-row justify-between items-center bg-white/80 backdrop-blur-sm p-4 rounded-xl border-2 border-dotted border-[#DAADB0] shadow-sm gap-4">
          <div className="flex items-center gap-3">
            <div className="text-[#C0DBB8] p-2 bg-[#F4E9E7] rounded-full border border-[#DAADB0]">
              <Flower size={24} />
            </div>
            <div className="text-center md:text-left">
              <h1 className="text-2xl font-black text-[#DAADB0] tracking-tight">koziza's webstore ♪</h1>
              <p className="text-xs text-[#DAADB0] font-bold">space for the girls & artists</p>
            </div>
          </div>

          <nav className="flex flex-wrap justify-center gap-2">
            {navItems.map((tab) => (
              <Link
                key={tab.id}
                href={tab.id}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold transition-all ${
                  pathname === tab.id || (tab.id !== '/' && pathname.startsWith(tab.id))
                    ? 'bg-[#C0DBB8] text-white shadow-[2px_2px_0px_#DAADB0] border-2 border-[#C0DBB8]' 
                    : 'bg-white text-[#DAADB0] border-2 border-[#F4E9E7] hover:bg-[#F4E9E7] hover:border-[#DAADB0]'
                }`}
              >
                <tab.icon size={14} />
                {tab.label}
              </Link>
            ))}
          </nav>
        </header>

        {/* MAIN LAYOUT GRID */}
        <div className={`grid grid-cols-1 ${pathname === '/' ? 'lg:grid-cols-12 gap-8' : ''}`}>
          
          {/* LEFT COLUMN (Main Content Area) */}
          <div className={`${pathname === '/' ? 'lg:col-span-8' : 'w-full'} space-y-6 order-2 lg:order-1`}>
            {children}
          </div>

          {/* RIGHT COLUMN (Profile / About Me area) */}
          {pathname === '/' && (
            <div className="lg:col-span-4 space-y-6 order-1 lg:order-2">
              {/* Profile Info */}
              <WindowBox title="🎀 profile">
                <div className="flex flex-col items-center text-center h-full justify-center">
                  <div className="w-32 h-32 bg-white rounded-lg border-2 border-dashed border-[#DAADB0] flex items-center justify-center text-[#C0DBB8] mb-4 shadow-inner">
                    <img src="/images/koziza_hero.png" alt="" />
                  </div>
                  <h2 className="text-2xl font-black text-[#DAADB0]">koziza</h2>
                  <p className="italic text-xs text-stone-400 mb-3 font-medium">"pixel princess & webmaiden"</p>
                  <div className="w-full h-px bg-gradient-to-r from-transparent via-[#DAADB0] to-transparent my-2"></div>
                  <p className="text-sm text-stone-500 leading-relaxed px-2">
                    Hello everyone ♡ I make cute, earthy things for cozy souls.
                  </p>
                  
                  <div className="mt-5 w-full bg-white p-3 rounded-lg text-[11px] text-left border border-[#F4E9E7] shadow-sm space-y-2">
                    {[
                      { label: "Status", val: "Updating theme! 🌿" },
                      { label: "Mood", val: "Cozy & Productive ☕" },
                      { label: "Location", val: "Dreamland 🌐" }
                    ].map((stat, idx) => (
                      <p key={idx} className="flex justify-between border-b border-dashed border-stone-50 pb-1 last:border-0">
                        <b className="text-[#DAADB0]">{stat.label}:</b> <span className="text-stone-500">{stat.val}</span>
                      </p>
                    ))}
                  </div>
                </div>
              </WindowBox>

              {/* Interests Table */}
              <WindowBox title="✨ interests">
                <div className="space-y-3">
                  {Object.entries(INTERESTS).map(([category, items]) => (
                    <div key={category} className="bg-white border border-[#F4E9E7] rounded overflow-hidden shadow-sm">
                      <div className="bg-[#F4E9E7] px-3 py-1.5 border-b border-[#DAADB0]">
                        <span className="font-bold text-[#DAADB0] text-[11px] uppercase tracking-wider">{category}</span>
                      </div>
                      <div className="p-3 text-xs text-stone-500 leading-relaxed">
                        {items}
                      </div>
                    </div>
                  ))}
                </div>
              </WindowBox>
            </div>
          )}
        </div>

        {/* FOOTER SECTION */}
        <div className="mt-10">
          <WindowBox title="💌 let's connect" className="border-[#C0DBB8]">
            <div className="flex flex-col md:flex-row gap-8 items-center justify-between h-full">
              
              <div className="flex-1 space-y-4 text-center md:text-left">
                <h3 className="text-xl font-bold text-[#DAADB0]">Find me online!</h3>
                <p className="text-sm text-stone-500 leading-relaxed max-w-lg">
                  Order inquiries or daily art updates? Find me here!
                </p>
                
                <div className="flex flex-wrap justify-center md:justify-start gap-3 pt-2">
                  {[
                    { icon: Camera, label: "Insta", href: "https://www.instagram.com/_koziza/" },
                    { icon: MessageSquare, label: "Twitter", href: "#" },
                    { icon: PlaySquare, label: "YouTube", href: "#" },
                    { icon: LinkIcon, label: "Ko-fi", href: "#" },
                  ].map((soc, i) => (
                    <a key={i} href={soc.href} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-4 py-2 bg-white text-[#DAADB0] rounded-lg transition-all border border-[#F4E9E7] hover:border-[#DAADB0] shadow-sm text-xs font-bold hover:bg-[#F4E9E7]">
                      <soc.icon size={16} /> {soc.label}
                    </a>
                  ))}
                </div>
              </div>

              {/* Contact Form */}
              <div className="w-full md:w-1/3 bg-white p-5 rounded-xl border border-dashed border-[#F4E9E7] shadow-sm">
                <form className="flex flex-col gap-3">
                  <input type="text" placeholder="Name" className="p-2.5 text-xs rounded-md border border-[#F4E9E7] outline-none focus:border-[#DAADB0] bg-[#F4E9E7]/50 focus:bg-white transition-all" />
                  <input type="email" placeholder="Email" className="p-2.5 text-xs rounded-md border border-[#F4E9E7] outline-none focus:border-[#DAADB0] bg-[#F4E9E7]/50 focus:bg-white transition-all" />
                  <textarea placeholder="Message..." rows={3} className="p-2.5 text-xs rounded-md border border-[#F4E9E7] outline-none focus:border-[#DAADB0] bg-[#F4E9E7]/50 focus:bg-white transition-all resize-none"></textarea>
                  <button type="button" className="bg-[#C0DBB8] text-white font-bold py-2.5 rounded-md text-xs hover:bg-[#A8C89E] transition-all flex items-center justify-center gap-2 shadow-[2px_2px_0px_#DAADB0] active:translate-y-[1px] active:shadow-none">
                    <MessageCircle size={14} /> Send Message
                  </button>
                </form>
              </div>

            </div>
          </WindowBox>
        </div>

        <footer className="mt-8 text-center text-xs text-[#DAADB0] font-bold pt-4">
          <p>Created by <Link href="https://daksh-kaushal.vercel.app" target="_blank"><u>Forge</u> and Koziza</Link> with love ♡</p>
          <p className="mt-1 font-medium text-stone-400">© 2026 all rights reserved</p>
        </footer>
      </div>

      {/* Global Styles for specific animations */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes marquee {
          0% { transform: translateX(100%); }
          100% { transform: translateX(-100%); }
        }
        @keyframes bgScroll {
          0% { background-position: 0 0; }
          100% { background-position: 60px 60px; }
        }
      `}} />
    </div>
  );
};
