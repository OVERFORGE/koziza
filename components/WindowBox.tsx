import React from 'react';
import { Minus, Square, X } from 'lucide-react';

export const WindowBox = ({ title, children, className = "" } : {title: string, children: React.ReactNode, className?: string}) => {
  return (
    <div className={`border-2 border-[#DAADB0] bg-white rounded-md overflow-hidden shadow-[4px_4px_0px_#DAADB0] ${className}`}>
      {/* Window Header */}
      <div className="bg-[#DAADB0] px-2 py-1 flex justify-between items-center border-b-2 border-[#DAADB0]">
        <span className="text-white font-bold text-sm tracking-wider flex items-center gap-1 drop-shadow-sm">
          {title}
        </span>
        <div className="flex gap-1">
          <button className="bg-[#F4E9E7] border border-[#DAADB0] text-[#DAADB0] w-4 h-4 flex items-center justify-center rounded-sm hover:bg-white"><Minus size={10} /></button>
          <button className="bg-[#F4E9E7] border border-[#DAADB0] text-[#DAADB0] w-4 h-4 flex items-center justify-center rounded-sm hover:bg-white"><Square size={8} /></button>
          <button className="bg-[#F4E9E7] border border-[#DAADB0] text-[#DAADB0] w-4 h-4 flex items-center justify-center rounded-sm hover:bg-white hover:text-[#DAADB0] transition-colors"><X size={10} /></button>
        </div>
      </div>
      {/* Window Content */}
      <div className="p-3 bg-[#F4E9E7] h-full flex flex-col">
        <div className="bg-white border border-dashed border-[#DAADB0] p-4 flex-1">
          {children}
        </div>
      </div>
    </div>
  );
};
