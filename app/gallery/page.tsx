"use client";
import { WindowBox } from "@/components/WindowBox";
import { Brush } from "lucide-react";

export default function GalleryPage() {
  return (
    <WindowBox title="🚧 maintenance" className="h-full">
      <div className="text-center py-16 flex flex-col items-center justify-center h-full">
        <div className="text-[#DAADB0] mb-4 animate-bounce p-4 bg-[#F4E9E7]/50 rounded-full border-2 border-dashed border-[#DAADB0]">
          <Brush size={48} />
        </div>
        <h3 className="text-xl font-bold text-[#DAADB0]">Gallery Updating</h3>
        <p className="text-sm text-stone-500 mt-2">Curating new pieces for the collection.</p>
      </div>
    </WindowBox>
  );
}
