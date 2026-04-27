"use client";
import { WindowBox } from "@/components/WindowBox";
import { Sparkles, Music, Star, ArrowRight } from "lucide-react";

export default function Home() {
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
            <Sparkles size={40} />
          </div>
          <div className="flex-1 text-center md:text-left">
            <h3 className="text-xl font-bold text-[#DAADB0] mb-2">Hello there, traveler!</h3>
            <p className="text-sm text-stone-500 leading-relaxed">
              You've stumbled upon my personal corner of the internet. Here you can find my art, read my thoughts, and purchase some of my handmade creations. Feel free to stay as long as you'd like, and don't forget to sign the guestbook (or just send me a message)!
            </p>
          </div>
        </div>
      </WindowBox>

      {/* Y2K Now Playing / Status Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <WindowBox title="🎵 now playing">
          <div className="flex items-center gap-4 bg-[#F4E9E7]/50 p-4 rounded-lg border border-[#F4E9E7]">
            <div className="w-12 h-12 bg-[#DAADB0] rounded flex items-center justify-center text-white animate-pulse">
              <Music size={20} />
            </div>
            <div>
              <p className="text-[10px] uppercase font-bold text-[#C0DBB8] tracking-wider">Listening to</p>
              <h4 className="font-bold text-stone-600 text-sm">Strawberry Blonde</h4>
              <p className="text-xs text-stone-400">Mitski</p>
            </div>
          </div>
        </WindowBox>

        <WindowBox title="⭐ current fixations">
          <ul className="space-y-2 p-2">
            <li className="flex items-center gap-2 text-sm text-stone-600">
              <Star size={14} className="text-[#C0DBB8]" /> Animal Crossing
            </li>
            <li className="flex items-center gap-2 text-sm text-stone-600">
              <Star size={14} className="text-[#C0DBB8]" /> Matcha Lattes
            </li>
            <li className="flex items-center gap-2 text-sm text-stone-600">
              <Star size={14} className="text-[#C0DBB8]" /> Crochet Sweaters
            </li>
          </ul>
        </WindowBox>
      </div>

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
