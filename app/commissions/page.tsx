"use client";
import { WindowBox } from "@/components/WindowBox";
import { PartyPopper, Heart } from "lucide-react";

export default function CommissionsPage() {
  return (
    <WindowBox title="✍️ commission details" className="h-full">
      <div className="mb-6 pb-4 border-b-2 border-dashed border-[#F4E9E7]">
        <h3 className="text-lg font-bold text-[#DAADB0] mb-2 flex items-center gap-2">Commissions OPEN <PartyPopper size={18} /></h3>
        <p className="text-sm text-stone-500 leading-relaxed">
          Custom chibis, jewelry, and nail art. Please read the TOS before inquiring.
        </p>
      </div>

      <div className="space-y-4">
        {[
          { step: "1: Choose Your Tier", desc: "Browse my portfolio to see digital vs physical items." },
          { step: "2: Submit a Request", desc: "Use the contact form with your references and color palettes." },
          { step: "3: Payment & Creation", desc: "Payments via PayPal. Weekly updates provided." }
        ].map((item, idx) => (
          <div key={idx} className="bg-white border border-[#F4E9E7] border-l-4 border-l-[#C0DBB8] p-4 rounded-r shadow-sm">
            <h4 className="font-bold text-[#DAADB0] mb-1">{item.step}</h4>
            <p className="text-xs text-stone-500">{item.desc}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 text-center">
        <button className="bg-[#DAADB0] text-white px-8 py-3 rounded-full font-bold shadow-[4px_4px_0px_#C0DBB8] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_#C0DBB8] transition-all text-sm flex items-center gap-2 mx-auto cursor-pointer">
          Request a Slot <Heart size={16} />
        </button>
      </div>
    </WindowBox>
  );
}
