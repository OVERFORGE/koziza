"use client";
import { WindowBox } from "@/components/WindowBox";
import { Palette, PlaySquare, Image as ImageIcon } from "lucide-react";
import Link from "next/link";
import { useState, useEffect } from "react";
import axios from "axios";

export default function PortfolioPage() {
  const [projects, setProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPortfolio = async () => {
      try {
        const res = await axios.get<any>("/api/portfolioRoute");
        if (res.data.success) {
          setProjects(res.data.data);
        }
      } catch (err) {
        console.error("Failed to fetch portfolio", err);
      } finally {
        setLoading(false);
      }
    };
    fetchPortfolio();
  }, []);

  if (loading) {
    return <div className="text-center py-20 font-black text-[#DAADB0]">Loading Portfolio...</div>;
  }

  return (
    <div className="space-y-6">
      <WindowBox title="📁 professional portfolio">
        <div className="mb-2 pb-4 border-b-2 border-dashed border-[#F4E9E7]">
          <h3 className="text-lg font-bold text-[#DAADB0] mb-2 flex items-center gap-2">Selected Works <Palette size={18} /></h3>
          <p className="text-sm text-stone-500 leading-relaxed">
            A collection of my past commissions, professional work, and collaborations. Click on a project to see full details and videos!
          </p>
        </div>
      </WindowBox>

      {projects.map((category) => (
        <WindowBox key={category.categoryName} title={`✨ ${category.categoryName.toLowerCase()}`}>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {category.projectList.map((project: any) => (
              <Link
                key={project.slug}
                href={`/portfolio/${project.slug}`}
                className="group border-2 border-[#F4E9E7] rounded-lg bg-white hover:border-[#C0DBB8] hover:shadow-[4px_4px_0px_#F4E9E7] transition-all flex flex-col h-full overflow-hidden"
              >
                <div className="w-full aspect-video bg-[#F4E9E7]/30 border-b-2 border-[#F4E9E7] group-hover:border-[#C0DBB8] transition-colors relative flex items-center justify-center overflow-hidden">
                  <img
                    src={project.projectImage}
                    alt={project.projectName}
                    className="w-full h-full object-cover group-hover:scale-105 duration-300"
                  />
                </div>
                <div className="p-4 flex-1 flex flex-col">
                  <h3 className="text-md font-bold text-[#DAADB0] mb-1 group-hover:text-[#C0DBB8] transition-colors">
                    {project.projectName}
                  </h3>
                  {project.smallDescription && (
                    <p className="text-[11px] text-stone-500 leading-relaxed line-clamp-2 mt-2">
                      {project.smallDescription}
                    </p>
                  )}
                  <div className="mt-auto pt-3 flex justify-end">
                    <span className="text-[10px] font-bold text-white bg-[#C0DBB8] px-2 py-0.5 rounded-full flex items-center gap-1 shadow-sm">
                      <ImageIcon size={10} /> View Project
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </WindowBox>
      ))}
    </div>
  );
}
