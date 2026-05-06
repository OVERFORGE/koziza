import Link from "next/link";
import connectDB from "@/lib/mongodb";
import portfolioModel from "@/models/portfolioModel";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;

  await connectDB();
  const project = await portfolioModel.findOne({ slug });

  if (!project) {
    return (
      <div className="space-y-6">
        <Link href="/portfolio" className="inline-flex items-center gap-2 text-xs font-bold text-[#DAADB0] hover:text-[#C0DBB8] transition-colors bg-white px-4 py-2 rounded-full border-2 border-dashed border-[#F4E9E7] shadow-sm">
          ← Back to Portfolio
        </Link>
        <div className="text-center py-16 bg-white border-2 border-dashed border-[#DAADB0] rounded-lg">
          <h1 className="text-2xl font-bold text-[#DAADB0]">Project Not Found</h1>
          <p className="mt-4 text-sm text-stone-500">No project matches: {slug}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Link href="/portfolio" className="inline-flex items-center gap-2 text-xs font-bold text-[#DAADB0] hover:text-[#C0DBB8] transition-colors bg-white px-4 py-2 rounded-full border-2 border-dashed border-[#F4E9E7] shadow-sm">
        ← Back to Portfolio
      </Link>

      <div className="flex flex-col md:flex-row gap-8">
        <div className="w-full md:w-1/3">
          <div className="w-full aspect-square md:aspect-auto md:h-full bg-[#F4E9E7]/30 border-2 border-dashed border-[#DAADB0] rounded-lg overflow-hidden flex items-center justify-center p-2">
            <img
              src={project.projectImage}
              alt={project.projectName}
              className="w-full h-full object-cover rounded shadow-sm"
            />
          </div>
        </div>
        <div className="w-full md:w-2/3">
          <div className="bg-white border-2 border-[#F4E9E7] rounded-lg p-6 shadow-[4px_4px_0px_#F4E9E7] h-full flex flex-col">
            <h1 className="text-3xl md:text-5xl font-black text-[#DAADB0] mb-4 tracking-tight">
              {project.projectName}
            </h1>
            
            <div className="w-full h-px bg-gradient-to-r from-[#DAADB0] to-transparent my-4"></div>

            {project.longDescription ? (
              <p className="text-sm md:text-base text-stone-500 leading-relaxed whitespace-pre-wrap">
                {project.longDescription}
              </p>
            ) : (
              <p className="text-sm md:text-base text-stone-400 italic">
                {project.smallDescription || "No detailed description available."}
              </p>
            )}
          </div>
        </div>
      </div>

      {project.videoLink && project.videoLink.length > 0 && project.videoLink[0].link !== "" && (
        <div className="bg-white border-2 border-[#DAADB0] rounded-lg overflow-hidden shadow-[4px_4px_0px_#DAADB0]">
          <div className="bg-[#DAADB0] px-4 py-2 border-b-2 border-[#DAADB0]">
            <h3 className="text-sm font-bold text-white tracking-wider uppercase flex items-center gap-2">
              ▶ Project Videos
            </h3>
          </div>
          <div className="p-4 bg-[#F4E9E7]/50">
            <ul className="grid grid-cols-1 gap-6">
              {project.videoLink.map((url: any, index: number) =>
                url && url.link !== "" ? (
                  <div
                    key={index}
                    className="bg-white border border-[#F4E9E7] p-2 rounded-md shadow-sm hover:border-[#C0DBB8] transition-colors"
                  >
                    <iframe
                      className="w-full aspect-video rounded-md"
                      src={url.link.replace("watch?v=", "embed/")}
                      title={`Video ${index + 1}`}
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                    ></iframe>

                    {url.videoDescription && (
                      <p className="text-[11px] text-stone-500 mt-2 font-medium leading-tight">
                        {url.videoDescription}
                      </p>
                    )}
                  </div>
                ) : null
              )}
            </ul>
          </div>
        </div>
      )}

      {project.subVideoLink && project.subVideoLink.length > 0 && project.subVideoLink[0].link !== "" && (
        <div className="bg-white border-2 border-[#F4E9E7] rounded-lg overflow-hidden">
          <div className="bg-[#F4E9E7] px-4 py-2 border-b-2 border-[#F4E9E7]">
            <h3 className="text-sm font-bold text-[#DAADB0] tracking-wider uppercase flex items-center gap-2">
              ↳ Additional Media
            </h3>
          </div>
          <div className="p-4 bg-white">
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {project.subVideoLink.map((url: any, index: number) =>
                url && url.link !== "" ? (
                  <div
                    key={index}
                    className="bg-[#F4E9E7]/30 border border-[#F4E9E7] p-2 rounded-md"
                  >
                    <iframe
                      className="w-full aspect-video rounded-md"
                      src={url.link.replace("watch?v=", "embed/")}
                      title={`Sub Video ${index + 1}`}
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                    ></iframe>

                    {url.videoDescription && (
                      <p className="text-[11px] text-stone-500 mt-2 font-medium leading-tight">
                        {url.videoDescription}
                      </p>
                    )}
                  </div>
                ) : null
              )}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
