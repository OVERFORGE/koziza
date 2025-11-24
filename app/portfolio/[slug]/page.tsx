interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;

  const projects = [
    {
      categoryName: "Video Tracking",
      projectList: [
        {
          slug: "jelly-fish",
          projectName: "Jelly Fish",
          projectImage: "/images/koziza_hero.png",
          smallDescription:
            "Lorem ipsum dolor sit amet consectetur adipisicing elit...",
          longDescription:
            "Full long description for Jelly Fish project goes here...",
          videoLink: ["", ""],
        },
        {
          slug: "vr-glitter",
          projectName: "VR Glitter",
          projectImage: "/images/koziza_hero.png",
          smallDescription: "Short description for VR Glitter",
          longDescription:
            "Full details about VR Glitter project goes here...",
          videoLink: ["", ""],
        },
        {
          slug: "projection",
          projectName: "Projection",
          projectImage: "/images/koziza_hero.png",
          smallDescription: "Short description for Projection",
          longDescription: "Full details about Projection project...",
          videoLink: ["", ""],
        },
      ],
    },

    // You added another duplicate category - keeping it for your structure
    {
      categoryName: "Video Tracking 2",
      projectList: [
        {
          slug: "jelly-fish",
          projectName: "Jelly Fish",
          projectImage: "/images/koziza_hero.png",
          smallDescription:
            "Lorem ipsum dolor sit amet consectetur adipisicing elit...",
          longDescription:
            "Full long description for Jelly Fish project goes here...",
          videoLink: ["", ""],
        },
        {
          slug: "vr-glitter",
          projectName: "VR Glitter",
          projectImage: "/images/koziza_hero.png",
          smallDescription: "",
          longDescription: "",
          videoLink: ["", ""],
        },
        {
          slug: "projection",
          projectName: "Projection",
          projectImage: "/images/koziza_hero.png",
          smallDescription: "",
          longDescription: "",
          videoLink: ["", ""],
        },
      ],
    },
  ];

  // 🔍 FIND PROJECT FROM ALL CATEGORIES
  const allProjects = projects.flatMap((cat) => cat.projectList);
  const project = allProjects.find((p) => p.slug === slug);

  // ❌ If not found → show message
  if (!project) {
    return (
      <div className="min-h-screen bg-bbg-pink pt-40 p-6">
        <h1 className="text-3xl font-bold">Project Not Found</h1>
        <p className="mt-4 text-lg">No project matches: {slug}</p>
      </div>
    );
  }

  // ✅ Return the correct project
  return (
    <div className="min-h-screen bg-bbg-pink pt-80 p-6 md:px-25">
      {/* Title */}
      <h1 className="text-4xl font-bold mb-6">{project.projectName}</h1>

      {/* Image */}
      <div className="w-full h-60 rounded-lg overflow-hidden bg-white shadow-md">
        <img
          src={project.projectImage}
          alt={project.projectName}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Small Description */}
      <p className="mt-6 text-lg text-bbg-darkestpink">
        {project.smallDescription}
      </p>

      {/* Long Description */}
      {project.longDescription && (
        <p className="mt-4 text-md text-bbg-darkpink leading-relaxed">
          {project.longDescription}
        </p>
      )}

      {/* Video Links */}
      {project.videoLink.length > 0 && (
        <div className="mt-8">
          <h3 className="text-xl font-bold mb-3">Project Videos</h3>
          <ul className="list-disc pl-6 space-y-1">
            {project.videoLink.map((url, index) =>
              url ? (
                <li key={index}>
                  <a href={url} className="text-blue-600 underline" target="_blank">
                    Video {index + 1}
                  </a>
                </li>
              ) : null
            )}
          </ul>
        </div>
      )}
    </div>
  );
}
