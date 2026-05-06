"use client";
import { useState, useEffect } from "react";
import { WindowBox } from "@/components/WindowBox";
import { Camera, X, ExternalLink } from "lucide-react";

export default function GalleryPage() {
  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [activePost, setActivePost] = useState<any | null>(null);

  useEffect(() => {
    const fetchInstagramFeed = async () => {
      try {
        const res = await fetch("https://feeds.behold.so/zNjJQeqQzE5aNHnXR7O8");
        const data = await res.json();
        if (data && data.posts) {
          setPosts(data.posts);
        }
      } catch (error) {
        console.error("Failed to fetch Instagram feed", error);
      } finally {
        setLoading(false);
      }
    };
    fetchInstagramFeed();
  }, []);

  return (
    <div>
      <WindowBox title="🎨 my instagram portfolio">
        <div className="p-2">
          <div className="text-center mb-6">
            <h2 className="text-lg font-black text-[#DAADB0] flex items-center justify-center gap-2 mb-1">
              <Camera size={20} /> Instagram Feed
            </h2>
            <p className="text-xs text-stone-400 font-medium">
              Latest artworks and updates from my Instagram. Click a post to view! 💌
            </p>
          </div>

          {loading && (
            <div className="text-center py-12 text-[#DAADB0] font-bold">Loading feed...</div>
          )}

          {!loading && posts.length === 0 && (
            <div className="text-center py-16 border-2 border-dashed border-[#F4E9E7] rounded-xl">
              <p className="text-4xl mb-3">🎨</p>
              <p className="font-bold text-stone-400">No artworks loaded. Check back soon!</p>
            </div>
          )}

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {posts.map(post => (
              <button
                key={post.id}
                onClick={() => setActivePost(post)}
                className="relative aspect-square bg-[#F4E9E7]/50 rounded-xl overflow-hidden group border-2 border-transparent hover:border-[#DAADB0] transition-all"
              >
                <img 
                  src={post.sizes?.large?.mediaUrl || post.mediaUrl} 
                  alt={post.prunedCaption || "Instagram post"} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" 
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all flex items-center justify-center opacity-0 group-hover:opacity-100">
                  <span className="bg-white/90 text-[#DAADB0] px-4 py-2 rounded-full font-bold text-xs shadow-lg flex items-center gap-2">
                    View Post
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </WindowBox>

      {/* Post Detail Modal */}
      {activePost && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={(e) => { if (e.target === e.currentTarget) setActivePost(null); }}
        >
          <div className="bg-white rounded-2xl w-full max-w-3xl max-h-[90vh] overflow-hidden shadow-2xl flex flex-col md:flex-row border-2 border-[#DAADB0]">
            {/* Image */}
            <div className="md:w-1/2 bg-stone-100 flex items-center justify-center flex-shrink-0 relative">
              <img 
                src={activePost.sizes?.large?.mediaUrl || activePost.mediaUrl} 
                alt={activePost.prunedCaption || "Instagram post"} 
                className="w-full h-full object-contain max-h-[50vh] md:max-h-[90vh]" 
              />
            </div>

            {/* Info Panel */}
            <div className="md:w-1/2 flex flex-col h-full max-h-[90vh] bg-white">
              {/* Header */}
              <div className="flex items-center justify-between p-4 border-b border-dashed border-[#F4E9E7] bg-[#F4E9E7]/20">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-[#DAADB0] rounded-full flex items-center justify-center text-white font-black text-sm">K</div>
                  <div>
                    <span className="font-bold text-[#DAADB0] text-sm block leading-tight">_koziza</span>
                    <span className="text-[10px] text-stone-400 font-bold uppercase tracking-wider">{new Date(activePost.timestamp).toLocaleDateString()}</span>
                  </div>
                </div>
                <button onClick={() => setActivePost(null)} className="text-stone-400 hover:text-[#DAADB0] transition-colors bg-white rounded-full p-1 border border-[#F4E9E7]">
                  <X size={16} />
                </button>
              </div>

              {/* Caption */}
              <div className="flex-1 overflow-y-auto p-5 custom-scrollbar">
                {activePost.caption ? (
                  <p className="text-sm text-stone-600 leading-relaxed whitespace-pre-wrap font-medium">
                    {activePost.caption}
                  </p>
                ) : (
                  <p className="text-sm text-stone-400 italic">No caption provided.</p>
                )}
                
                {activePost.hashtags && activePost.hashtags.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-1">
                    {activePost.hashtags.map((tag: string, idx: number) => (
                      <span key={idx} className="text-xs font-bold text-[#DAADB0] bg-[#F4E9E7]/40 px-2 py-0.5 rounded-md">
                        #{tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Footer Action */}
              <div className="p-4 border-t border-dashed border-[#F4E9E7] bg-stone-50">
                <a 
                  href={activePost.permalink} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-full bg-[#C0DBB8] text-white py-3 rounded-xl font-bold shadow-[3px_3px_0px_#DAADB0] hover:translate-y-[2px] hover:shadow-[1px_1px_0px_#DAADB0] transition-all flex items-center justify-center gap-2 text-sm"
                >
                  View on Instagram <ExternalLink size={16} />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
