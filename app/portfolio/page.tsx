"use client";
import { WindowBox } from "@/components/WindowBox";
import { Palette, PlaySquare, Image as ImageIcon } from "lucide-react";
import Link from "next/link";

const projects = [
  {
    categoryName: "3D Art",
    projectList: [
      {
        slug: "rabit-rage",
        projectName: "Rabit Rage",
        projectImage: "/images/koziza_hero.png",
        smallDescription: "Lorem ipsum dolor sit amet consectetur adipisicing elit...",
      },
      {
        slug: "neko-pet-caretaker",
        projectName: "Neko Pet Caretaker",
        projectImage: "/images/neko-pet-caretaker.png",
        smallDescription: "Short description for VR Glitter",
      },
      {
        slug: "eye-angel",
        projectName: "Eye Angel",
        projectImage: "/images/koziza_hero.png",
        smallDescription: "Short description for Projection",
      },
      {
        slug: "dancing-apocalypse",
        projectName: "Dancing Apocalypse",
        projectImage: "/images/dancing-apocalypse.png",
        smallDescription: "Short description for Projection",
      },
      {
        slug: "zonut",
        projectName: "Zonut",
        projectImage: "/images/koziza_hero.png",
        smallDescription: "Short description for Projection",
      },
      {
        slug: "3D-nail-rings",
        projectName: "3D Nail Rings",
        projectImage: "/images/koziza_hero.png",
        smallDescription: "Short description for Projection",
      },
      {
        slug: "one-eyed-angel",
        projectName: "1-Eyed Angel",
        projectImage: "/images/one-eyed-angel.png",
        smallDescription: "Short description for Projection",
      },
    ],
  },
  {
    categoryName: "Video Art",
    projectList: [
      {
        slug: "vr-glitter-world",
        projectName: "VR Glitter World",
        projectImage: "/images/koziza_hero.png",
        smallDescription: "",
      },
      {
        slug: "projection",
        projectName: "Projection",
        projectImage: "/images/koziza_hero.png",
        smallDescription: "",
      },
      {
        slug: "triangle-maze",
        projectName: "Triangle Maze",
        projectImage: "/images/triangle-maze.png",
        smallDescription: "",
      },
      {
        slug: "potato-pasta",
        projectName: "Potato Pasta",
        projectImage: "/images/potato-pasta.png",
        smallDescription: "",
      },
      {
        slug: "baby-fever-dream",
        projectName: "Baby Fever Dream",
        projectImage: "/images/koziza_hero.png",
        smallDescription: "",
      },
      {
        slug: "fps-animation",
        projectName: "FPS Animation",
        projectImage: "/images/koziza_hero.png",
        smallDescription: "",
      },
    ],
  },
  {
    categoryName: "Installations",
    projectList: [
      {
        slug: "sonic-machine-wonderland",
        projectName: "Sonic Machine Wonderland",
        projectImage: "/images/sonic-machine-wonderland.png",
        smallDescription: "",
      },
      {
        slug: "thunderstorm",
        projectName: "Thunderstorm",
        projectImage: "/images/koziza_hero.png",
        smallDescription: "",
      },
      {
        slug: "illusio-room",
        projectName: "Illusio Room",
        projectImage: "/images/illusio-room.png",
        smallDescription: "",
      },
      {
        slug: "op-witch",
        projectName: "Overpowered Witch",
        projectImage: "/images/op-witch.png",
        smallDescription: "",
      },
      {
        slug: "appertains",
        projectName: "Appertains",
        projectImage: "/images/appertains.png",
        smallDescription: "Short description for Projection",
      },
      {
        slug: "endless-whispers",
        projectName: "Endless Whispers",
        projectImage: "/images/endless-whispers.png",
        smallDescription: "Short description for Projection",
      },
    ],
  },
];

export default function PortfolioPage() {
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
            {category.projectList.map((project) => (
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
