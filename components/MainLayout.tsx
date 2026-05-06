"use client";
import React, { useContext, useState, useRef, useEffect } from 'react';
import { Heart, ShoppingBag, Palette, MessageCircle, PenTool, BookOpen, Flower, User, Leaf, Sparkles, Camera, MessageSquare, PlaySquare, Link as LinkIcon, Play, Pause, Music, Loader2, X, CheckCircle ,HeartIcon } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { UserWidget } from './UserWidget';
import { WindowBox } from './WindowBox';
import LoginPopup from './LoginPopup';
import { AppContext } from '@/context/AppContext';
import axios from 'axios';

const formatTime = (time: number) => {
  if (isNaN(time)) return "0:00";
  const minutes = Math.floor(time / 60);
  const seconds = Math.floor(time % 60);
  return `${minutes}:${seconds.toString().padStart(2, '0')}`;
};

const AdvancedAudioPlayer = ({ songName, src, coverImg }: { songName: string, src: string, coverImg?: string }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime);
    }
  };

  const handleLoadedMetadata = () => {
    if (audioRef.current && !isNaN(audioRef.current.duration)) {
      setDuration(audioRef.current.duration);
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newTime = Number(e.target.value);
    if (audioRef.current) {
      audioRef.current.currentTime = newTime;
      setCurrentTime(newTime);
    }
  };

  useEffect(() => {
    let animationFrameId: number;

    const updateProgress = () => {
      if (audioRef.current && isPlaying) {
        setCurrentTime(audioRef.current.currentTime);
      }
      animationFrameId = requestAnimationFrame(updateProgress);
    };

    if (isPlaying) {
      animationFrameId = requestAnimationFrame(updateProgress);
    }

    return () => cancelAnimationFrame(animationFrameId);
  }, [isPlaying]);

  const progressPercentage = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div className="bg-white border-2 border-[#F4E9E7] p-5 rounded-3xl flex items-center gap-5 shadow-sm w-full group hover:border-[#DAADB0] transition-colors relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-24 h-24 bg-[#F4E9E7]/30 rounded-bl-[100px] -z-10 pointer-events-none group-hover:bg-[#DAADB0]/10 transition-colors"></div>
      
      <audio 
        ref={audioRef} 
        src={src} 
        onEnded={() => setIsPlaying(false)}
        onLoadedMetadata={handleLoadedMetadata}
        onLoadedData={handleLoadedMetadata}
        onCanPlay={handleLoadedMetadata}
        onDurationChange={handleLoadedMetadata}
      />
      
      {/* Song Cover */}
      <div className={`w-16 h-16 flex-shrink-0 rounded-full border-[3px] border-dashed ${isPlaying ? 'border-[#C0DBB8] animate-[spin_4s_linear_infinite]' : 'border-[#DAADB0]'} overflow-hidden relative shadow-sm`}>
        <img src={"/images/silly_cat.jpeg"} alt="Song Cover" className="w-full h-full object-cover" />
        {/* Vinyl inner circle */}
        <div className="absolute inset-0 m-auto w-3 h-3 bg-white rounded-full border border-stone-200"></div>
      </div>

      {/* Progress & Controls */}
      <div className="flex-1 flex flex-col justify-center min-w-0 pr-2">
        <div className="flex justify-between items-end mb-1">
          <span className="text-xs font-bold text-[#DAADB0] truncate pr-2 flex items-center gap-1">
            {songName} {isPlaying && <Music size={10} className="animate-pulse text-[#C0DBB8]" />}
          </span>
          <button 
            onClick={togglePlay} 
            className="text-white bg-[#DAADB0] hover:bg-[#C0DBB8] transition-colors w-9 h-9 flex items-center justify-center rounded-full shadow-[2px_2px_0px_#F4E9E7] active:translate-y-[1px] active:shadow-none flex-shrink-0"
          >
            {isPlaying ? <Pause size={14} fill="currentColor" /> : <Play size={14} fill="currentColor" className="ml-[2px]" />}
          </button>
        </div>
        
        <div className="flex items-center gap-2">
          <span className="text-[9px] font-black text-stone-400 w-6 text-right flex-shrink-0">{formatTime(currentTime)}</span>
          <div className="relative flex-1 h-6 flex items-center group/slider min-w-0">
            <input 
              type="range" 
              min={0} 
              max={duration || 100} 
              value={currentTime} 
              onChange={handleSeek}
              className="absolute inset-0 w-full opacity-0 cursor-pointer z-10"
            />
            {/* Wavy tracks wrapper to prevent overflowing on the right */}
            <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-4 overflow-hidden pointer-events-none">
              {/* Background */}
              <div 
                className="w-full h-full bg-repeat-x"
                style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 10'%3E%3Cpath d='M0 5 Q 5 0, 10 5 T 20 5' fill='none' stroke='%23F4E9E7' stroke-width='4' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E")`, backgroundSize: '20px 10px' }}
              ></div>
              {/* Fill */}
              <div 
                className="absolute left-0 top-0 h-full bg-repeat-x transition-all duration-75 ease-linear" 
                style={{ width: `${progressPercentage}%`, backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 10'%3E%3Cpath d='M0 5 Q 5 0, 10 5 T 20 5' fill='none' stroke='%23DAADB0' stroke-width='4' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E")`, backgroundSize: '20px 10px' }}
              ></div>
            </div>

            {/* Thumb indicator */}
            <div 
              className="absolute h-4 w-4 bg-[#C0DBB8] rounded-full border-2 border-white shadow-sm pointer-events-none transition-transform group-hover/slider:scale-125 z-20"
              style={{ left: `calc(${progressPercentage}% - 8px)` }}
            ></div>
          </div>
          <span className="text-[9px] font-black text-stone-400 w-6 flex-shrink-0">{formatTime(duration)}</span>
        </div>
      </div>
    </div>
  );
};

const INTERESTS = {
  "General": "Drawing ♡ Nail Art ✧ Animation ♡ Crocheting ✧ Gaming ♡ Digital Art ✧ Sewing ♡ Music",
  "Aesthetics": "Coquette, Goth <3",
  "Tools": "Blender, Krita, Aseprite, CapCut ",
};

const ContactSection = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.post("/api/contactRoute", { name, email, message, type: "general" });
      setSent(true);
      setName(""); setEmail(""); setMessage("");
      setTimeout(() => setSent(false), 4000);
    } catch {
      // silently fail; toast can be added later
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mt-12 pb-4">
      <WindowBox title="💌 let's connect" className="border-[#C0DBB8]">
        <div className="flex flex-col md:flex-row gap-8 items-start justify-between">
          <div className="flex-1 space-y-4 text-center md:text-left">
            <h3 className="text-xl font-bold text-[#DAADB0]">Find me online!</h3>
            <p className="text-sm text-stone-500 leading-relaxed max-w-lg">
              Order inquiries or daily art updates? Find me here!
            </p>
            <div className="flex flex-wrap justify-center md:justify-start gap-3 pt-2">
              {[
                { icon: Camera, label: "Insta", href: "https://www.instagram.com/_koziza/" },
                { icon: MessageSquare, label: "Twitter", href: "#" },
                { icon: PlaySquare, label: "YouTube", href: "https://www.youtube.com/@koziza/" },
                { icon: LinkIcon, label: "Ko-fi", href: "#" },
              ].map((soc, i) => (
                <a key={i} href={soc.href} target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 bg-white text-[#DAADB0] rounded-lg transition-all border border-[#F4E9E7] hover:border-[#DAADB0] shadow-sm text-xs font-bold hover:bg-[#F4E9E7]">
                  <soc.icon size={16} /> {soc.label}
                </a>
              ))}
            </div>
          </div>

          {/* Contact Form */}
          <div className="w-full md:w-5/12 bg-white p-5 rounded-xl border border-dashed border-[#F4E9E7] shadow-sm">
            {sent ? (
              <div className="flex flex-col items-center justify-center gap-3 py-6 text-center">
                <CheckCircle size={32} className="text-[#C0DBB8]" />
                <p className="font-bold text-[#DAADB0] text-sm">Message sent! I'll reply soon ♡</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-3">
                <h4 className="text-xs font-black text-[#DAADB0] mb-1">Send me a message ✉️</h4>
                <input required type="text" placeholder="Your Name" value={name}
                  onChange={e => setName(e.target.value)}
                  className="p-2.5 text-xs rounded-md border border-[#F4E9E7] outline-none focus:border-[#DAADB0] bg-[#F4E9E7]/50 focus:bg-white transition-all" />
                <input required type="email" placeholder="Your Email" value={email}
                  onChange={e => setEmail(e.target.value)}
                  className="p-2.5 text-xs rounded-md border border-[#F4E9E7] outline-none focus:border-[#DAADB0] bg-[#F4E9E7]/50 focus:bg-white transition-all" />
                <textarea required placeholder="What's on your mind?..." rows={4} value={message}
                  onChange={e => setMessage(e.target.value)}
                  className="p-2.5 text-xs rounded-md border border-[#F4E9E7] outline-none focus:border-[#DAADB0] bg-[#F4E9E7]/50 focus:bg-white transition-all resize-none" />
                <button type="submit" disabled={loading}
                  className="bg-[#C0DBB8] text-white font-bold py-2.5 rounded-md text-xs hover:bg-[#A8C89E] transition-all flex items-center justify-center gap-2 shadow-[2px_2px_0px_#DAADB0] active:translate-y-[1px] active:shadow-none disabled:opacity-60">
                  {loading ? <Loader2 size={14} className="animate-spin" /> : <><MessageCircle size={14} /> Send Message</>}
                </button>
              </form>
            )}
          </div>
        </div>
      </WindowBox>
    </div>
  );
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
        <div className="inline-flex animate-[marquee_25s_linear_infinite]">
          <span className="pr-8">✧･ﾟ: *✧･ﾟ:* WELCOME TO MY SHOP AND PORTFOLIO *:･ﾟ✧*:･ﾟ✧ NEW STICKERS AVAILABLE NOW *:･ﾟ✧*:･ﾟ✧ COMMISSIONS OPEN NOW *:･ﾟ✧*:･ﾟ✧ THANK YOU FOR SUPPORTING MY ART! ♡</span>
          <span className="pr-8">✧･ﾟ: *✧･ﾟ:* WELCOME TO MY SHOP AND PORTFOLIO *:･ﾟ✧*:･ﾟ✧ NEW STICKERS AVAILABLE NOW *:･ﾟ✧*:･ﾟ✧ COMMISSIONS OPEN NOW *:･ﾟ✧*:･ﾟ✧ THANK YOU FOR SUPPORTING MY ART! ♡</span>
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
              <h1 className="text-2xl font-black text-[#DAADB0] tracking-tight">koziza's store </h1>
              <p className="text-xs text-[#DAADB0] font-bold">space for art & creativity</p>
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
                  <div className="w-32 h-32 bg-white rounded-lg border-2 border-dashed border-[#DAADB0] flex items-center justify-center text-[#C0DBB8] mb-4 shadow-inner overflow-hidden">
                    <Image src="/images/koziza_hero.png" alt="koziza" width={128} height={128} className="object-cover" priority />
                  </div>
                  <h2 className="text-2xl font-black text-[#DAADB0]">koziza</h2>
                  <p className="italic text-xs text-stone-400 mb-3 font-medium">"Digital & Traditional Artist"</p>
                  <div className="w-full h-px bg-gradient-to-r from-transparent via-[#DAADB0] to-transparent my-2"></div>
                  <p className="text-sm text-stone-500 leading-relaxed px-2">
                    Hello everyone ♡ I exist and do art.
                  </p>
                  
                  <div className="mt-5 w-full bg-white p-3 rounded-lg text-[11px] text-left border border-[#F4E9E7] shadow-sm space-y-2">
                    <p className="flex justify-between items-center border-b border-dashed border-stone-50 pb-1">
                      <b className="text-[#DAADB0]">Status:</b> <span className="text-stone-500">Active </span>
                    </p>
                    <p className="flex justify-between items-center pb-1 last:border-0">
                      <b className="text-[#DAADB0]">Mood:</b> <span className="text-stone-500">Creative </span>
                    </p>
                  </div>
                </div>
              </WindowBox>

              {/* Audio Player */}
              <div className="w-full">
                <AdvancedAudioPlayer songName="Silly Cat" src="/silly_cat.mp3" coverImg="/images/silly_cat.jpeg" />
              </div>

              {/* Interests Table */}
              <WindowBox title="🌸 interests">
                <div className="space-y-4">
                  {/* Decorative Image */}
                  <div className="w-full h-64 bg-[#F4E9E7]/50 rounded-lg border-2 border-dashed border-[#DAADB0] overflow-hidden flex items-center justify-center p-1">
                    <img src="/images/Suffering_Koziza.png" alt="Aesthetic Cover" className="w-full h-full object-cover rounded-md opacity-90 hover:opacity-100 transition-opacity" />
                  </div>
                  
                  {/* Interests List */}
                  <div className="space-y-3">
                    {Object.entries(INTERESTS).map(([category, items]) => (
                      <div key={category} className="bg-white border border-[#F4E9E7] rounded overflow-hidden shadow-sm hover:shadow-[2px_2px_0px_#F4E9E7] transition-shadow">
                        <div className="bg-[#F4E9E7] px-3 py-1.5 border-b border-[#DAADB0]">
                          <span className="font-bold text-[#DAADB0] text-[11px] uppercase tracking-wider">{category}</span>
                        </div>
                        <div className="p-3 text-xs text-stone-500 leading-relaxed">
                          {items}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </WindowBox>
            </div>
          )}
        </div>

        {/* FOOTER SECTION */}
        <ContactSection />

        <footer className="mt-8 text-center text-xs text-[#DAADB0] font-bold pt-4">
          <p>Created by <Link href="https://daksh-kaushal.vercel.app" target="_blank"><u>Forge</u> and Koziza</Link> with love ♡</p>
          <p className="mt-1 font-medium text-stone-400">© 2026 all rights reserved</p>
        </footer>
      </div>

      {/* Global Styles for specific animations */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        @keyframes bgScroll {
          0% { background-position: 0 0; }
          100% { background-position: 60px 60px; }
        }
      `}} />
    </div>
  );
};
