"use client";
import { useState, useEffect } from "react";
import { WindowBox } from "@/components/WindowBox";
import { PartyPopper, Heart, X, Loader2, CheckCircle, Palette, Sparkles, Clock, CreditCard } from "lucide-react";
import axios from "axios";


const TOS_POINTS = [
  "Payment is required upfront before work begins (via Fawran).",
  "3 revision rounds included. Additional revisions cost extra.",
  "Commercial use requires a separate license — please discuss before ordering.",
  "Cancellations after work has started are non-refundable.",
  "Reference images greatly speed up the process — provide as many as you can!",
  "I reserve the right to decline any request that makes me uncomfortable.",
];

function CommissionModal({ onClose, tiers }: { onClose: () => void, tiers: any[] }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [tier, setTier] = useState("");
  const [refs, setRefs] = useState("");
  const [details, setDetails] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!tier) { setError("Please select a commission type."); return; }
    setLoading(true);
    setError("");
    try {
      const res = await axios.post<any>("/api/contactRoute", {
        name,
        email,
        type: "commission",
        tier,
        refs,
        details,
      });
      if (res.data.success) {
        setSent(true);
      } else {
        setError(res.data.message || "Something went wrong. Please try again.");
      }
    } catch {
      setError("Failed to send. Please check your connection and try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
      <div className="bg-white w-full max-w-lg rounded-3xl border-2 border-[#F4E9E7] shadow-[8px_8px_0px_#C0DBB8] overflow-hidden max-h-[90vh] flex flex-col">
        {/* Modal Header */}
        <div className="flex items-center justify-between p-5 border-b border-dashed border-[#F4E9E7] bg-gradient-to-r from-[#F4E9E7]/60 to-white flex-shrink-0">
          <div>
            <h3 className="text-lg font-black text-[#DAADB0] flex items-center gap-2">
              <Palette size={18} /> Request a Commission
            </h3>
            <p className="text-xs text-stone-400 font-medium mt-0.5">I'll get back to you within 24h ♡</p>
          </div>
          <button onClick={onClose} className="text-stone-400 hover:text-[#DAADB0] transition-colors p-1 rounded-full hover:bg-[#F4E9E7]">
            <X size={20} />
          </button>
        </div>

        {/* Modal Body */}
        <div className="overflow-y-auto custom-scrollbar flex-1">
          {sent ? (
            <div className="flex flex-col items-center justify-center gap-4 py-12 px-6 text-center">
              <div className="w-16 h-16 bg-[#C0DBB8]/20 rounded-full flex items-center justify-center">
                <CheckCircle size={36} className="text-[#C0DBB8]" />
              </div>
              <div>
                <p className="font-black text-[#DAADB0] text-lg mb-1">Request Received! 🎉</p>
                <p className="text-sm text-stone-500">I'll check my WhatsApp and reply to your email soon. So excited to work with you!</p>
              </div>
              <button onClick={onClose} className="mt-2 bg-[#DAADB0] text-white font-bold px-6 py-2.5 rounded-full text-sm shadow-[2px_2px_0px_#C0DBB8] hover:bg-[#C8959A] transition-all active:translate-y-[1px] active:shadow-none">
                Close ♡
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="p-5 space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[10px] font-black text-[#DAADB0] uppercase tracking-wider block mb-1">Your Name</label>
                  <input required value={name} onChange={e => setName(e.target.value)}
                    placeholder="Name / Alias"
                    className="w-full p-2.5 text-xs rounded-lg border border-[#F4E9E7] outline-none focus:border-[#DAADB0] bg-[#F4E9E7]/40 focus:bg-white transition-all" />
                </div>
                <div>
                  <label className="text-[10px] font-black text-[#DAADB0] uppercase tracking-wider block mb-1">Your Email</label>
                  <input required type="email" value={email} onChange={e => setEmail(e.target.value)}
                    placeholder="your@email.com"
                    className="w-full p-2.5 text-xs rounded-lg border border-[#F4E9E7] outline-none focus:border-[#DAADB0] bg-[#F4E9E7]/40 focus:bg-white transition-all" />
                </div>
              </div>

              <div>
                <label className="text-[10px] font-black text-[#DAADB0] uppercase tracking-wider block mb-2">Commission Type</label>
                <div className="grid grid-cols-2 gap-2">
                  {tiers.map(t => (
                    <button type="button" key={t.name} onClick={() => setTier(t.name)}
                      className={`text-left p-2.5 rounded-xl border-2 transition-all ${tier === t.name ? 'border-[#DAADB0] bg-[#F4E9E7]/60' : 'border-[#F4E9E7] hover:border-[#DAADB0]/50 bg-white'}`}>
                      <span className="text-lg block mb-0.5">{t.emoji}</span>
                      <span className="text-[10px] font-black text-stone-600 leading-tight block">{t.name}</span>
                      <span className="text-[9px] font-bold text-[#C0DBB8]">{t.price}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-[10px] font-black text-[#DAADB0] uppercase tracking-wider block mb-1">References & Colors</label>
                <input value={refs} onChange={e => setRefs(e.target.value)}
                  placeholder="Link to refs, Pinterest board, colors you like..."
                  className="w-full p-2.5 text-xs rounded-lg border border-[#F4E9E7] outline-none focus:border-[#DAADB0] bg-[#F4E9E7]/40 focus:bg-white transition-all" />
              </div>

              <div>
                <label className="text-[10px] font-black text-[#DAADB0] uppercase tracking-wider block mb-1">Describe what you want</label>
                <textarea required value={details} onChange={e => setDetails(e.target.value)}
                  placeholder="Tell me everything! Character details, pose, mood, colors, anything important..."
                  rows={4}
                  className="w-full p-2.5 text-xs rounded-lg border border-[#F4E9E7] outline-none focus:border-[#DAADB0] bg-[#F4E9E7]/40 focus:bg-white transition-all resize-none" />
              </div>

              {error && (
                <p className="text-xs font-bold text-red-400 bg-red-50 border border-red-200 rounded-lg px-3 py-2">{error}</p>
              )}

              <button type="submit" disabled={loading || !tier}
                className="w-full bg-[#DAADB0] text-white font-bold py-3 rounded-xl text-sm hover:bg-[#C8959A] transition-all flex items-center justify-center gap-2 shadow-[3px_3px_0px_#C0DBB8] active:translate-y-[1px] active:shadow-none disabled:opacity-50">
                {loading ? <Loader2 size={16} className="animate-spin" /> : <><Heart size={16} /> Send Commission Request</>}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

export default function CommissionsPage() {
  const [showModal, setShowModal] = useState(false);
  const [commissionTiers, setCommissionTiers] = useState<any[]>([]);

  useEffect(() => {
    const fetchTiers = async () => {
      try {
        const res = await axios.get<any>("/api/commissionServiceRoute");
        if (res.data.success) {
          setCommissionTiers(res.data.data);
        }
      } catch (e) {
        console.error(e);
      }
    };
    fetchTiers();
  }, []);

  return (
    <>
      {showModal && <CommissionModal onClose={() => setShowModal(false)} tiers={commissionTiers} />}

      <div className="space-y-6">
        {/* Header */}
        <WindowBox title="✍️ commission details">
          <div className="mb-6 pb-4 border-b-2 border-dashed border-[#F4E9E7] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-bold text-[#DAADB0] mb-1 flex items-center gap-2">
                Commissions OPEN <PartyPopper size={18} />
              </h3>
              <p className="text-sm text-stone-500 leading-relaxed">
                Custom chibis, nail art designs, crochet patterns and more. Read below, then request a slot!
              </p>
            </div>
            <button
              onClick={() => setShowModal(true)}
              className="flex-shrink-0 bg-[#DAADB0] text-white px-6 py-2.5 rounded-full font-bold shadow-[4px_4px_0px_#C0DBB8] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_#C0DBB8] transition-all text-sm flex items-center gap-2 cursor-pointer"
            >
              Request a Slot <Heart size={16} />
            </button>
          </div>

          {/* Tiers Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
            {commissionTiers.map((tier, idx) => (
              <div key={idx} className="bg-white border-2 border-[#F4E9E7] hover:border-[#DAADB0] rounded-xl p-4 transition-all group">
                <div className="flex items-start gap-3">
                  <span className="text-3xl flex-shrink-0">{tier.emoji}</span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2 flex-wrap mb-1">
                      <h4 className="font-black text-[#DAADB0] text-sm">{tier.name}</h4>
                      <span className="text-[10px] font-black text-white bg-[#C0DBB8] px-2 py-0.5 rounded-full flex-shrink-0">{tier.price}</span>
                    </div>
                    <p className="text-xs text-stone-500 leading-relaxed mb-2">{tier.desc}</p>
                    <div className="flex items-center gap-1 text-[10px] text-stone-400 font-bold">
                      <Clock size={10} /> Est. {tier.time}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Process */}
          <h4 className="font-black text-[#DAADB0] text-sm mb-3 flex items-center gap-2"><Sparkles size={14} /> How it works</h4>
          <div className="space-y-3 mb-6">
            {[
              { step: "1. Request a Slot", desc: "Click 'Request a Slot' and fill out the form with your idea and references." },
              { step: "2. Approval & Payment", desc: "I'll review your request and confirm availability. Payment via Fawran before work begins." },
              { step: "3. Creation & Updates", desc: "I'll work on your commission and send you WIP updates along the way." },
              { step: "4. Delivery", desc: "Final file delivered via email in your preferred format. Revisions included!" },
            ].map((item, idx) => (
              <div key={idx} className="bg-white border-l-4 border-l-[#C0DBB8] border border-[#F4E9E7] p-3 rounded-r-xl">
                <h5 className="font-black text-[#DAADB0] text-xs mb-0.5">{item.step}</h5>
                <p className="text-xs text-stone-500">{item.desc}</p>
              </div>
            ))}
          </div>

          {/* TOS */}
          <div className="bg-[#F4E9E7]/40 border border-dashed border-[#DAADB0] rounded-xl p-4">
            <h4 className="font-black text-[#DAADB0] text-sm mb-3 flex items-center gap-2"><CreditCard size={14} /> Terms of Service</h4>
            <ul className="space-y-2">
              {TOS_POINTS.map((point, i) => (
                <li key={i} className="text-xs text-stone-500 flex items-start gap-2">
                  <span className="text-[#C0DBB8] font-black flex-shrink-0 mt-0.5">✦</span>
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </WindowBox>

        {/* CTA at bottom */}
        <div className="text-center py-4">
          <button
            onClick={() => setShowModal(true)}
            className="bg-[#DAADB0] text-white px-10 py-3.5 rounded-full font-bold shadow-[4px_4px_0px_#C0DBB8] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_#C0DBB8] transition-all text-sm flex items-center gap-2 mx-auto cursor-pointer"
          >
            Ready? Request a Slot! <Heart size={16} />
          </button>
        </div>
      </div>
    </>
  );
}
