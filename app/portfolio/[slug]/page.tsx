interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;

  const projects = [
    {
      categoryName: "3D Art",
      projectList: [
        {
          slug: "rabit-rage",
          projectName: "Rabit Rage",
          projectImage: "/images/koziza_hero.png",
          smallDescription:
            "Lorem ipsum dolor sit amet consectetur adipisicing elit...",
          longDescription:
            "Full long description for Jelly Fish project goes here...",
          videoLink: ["", ""],
        },
        {
          slug: "Neko Pet Caretaker",
          projectName: "Neko Pet Caretaker",
          projectImage: "/images/koziza_hero.png",
          smallDescription: "Short description for VR Glitter",
          longDescription:
            "Full details about VR Glitter project goes here...",
          videoLink: ["", ""],
        },
        {
          slug: "eye-angel",
          projectName: "Eye Angel",
          projectImage: "/images/koziza_hero.png",
          smallDescription: "Short description for Projection",
          longDescription: "Full details about Projection project...",
          videoLink: ["", ""],
        },
        
        {
          slug: "dancing-apocalypse",
          projectName: "Dancing Apocalypse",
          projectImage: "/images/koziza_hero.png",
          smallDescription: "Short description for Projection",
          longDescription: "Full details about Projection project...",
          videoLink: ["", ""],
        },
        {
          slug: "zonut",
          projectName: "Zonut",
          projectImage: "/images/koziza_hero.png",
          smallDescription: "Short description for Projection",
          longDescription: "Full details about Projection project...",
          videoLink: ["", ""],
        },
        {
          slug: "3D-nail-rings",
          projectName: "3D Nail Rings",
          projectImage: "/images/koziza_hero.png",
          smallDescription: "Short description for Projection",
          longDescription: "Full details about Projection project...",
          videoLink: ["", ""],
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
        {
          slug: "triangle-maze",
          projectName: "Triangle Maze",
          projectImage: "/images/koziza_hero.png",
          smallDescription: "",
          longDescription: "An endless stream of generated triangles blooms and collapses in constant motion, overlapping until they form a soft hallucination of shifting geometry. Each shape rises and fades in sync with the music. beats spark new triangles, melodies pull them into motion.As the sound grows livelier, the visuals multiply, surrounding the viewer in a pulse-driven world that feels alive, responsive, and immersive.",
          videoLink: ["https://www.youtube.com/watch?v=Jq0AB93pY4U"],
        },
        
      ],
    },
    {
      categoryName: "Installations",
      projectList: [
        {
          slug: "sonic-machine-wonderland",
          projectName: "Sonic Machine Wonderland",
          projectImage: "/images/koziza_hero.png",
          smallDescription:
            "",
          longDescription:
            "Sonic machines powered by DC motors and solenoids inspired by the of amusement park rides (an octopus bounce, a merry-go-round) turning motion into music. Sounds are generated in Ableton, while the physical speed of the machines can be adjusted for interactive play. The installation captures the joy and energy of amusement parks, showing how music and motion are inseparably linked to the thrill of these spaces.",
          videoLink: ["", ""],
        },
        {
          slug: "thunderstorm",
          projectName: "Thunderstorm",
          projectImage: "/images/koziza_hero.png",
          smallDescription: "",
          longDescription: "A cloud-shaped dress where fashion meets technology. Soft, sky-inspired forms hide LEDs wired to an Arduino heart, waiting to come alive. When high-pitched sounds ring out, sensors awaken the light within. flashes of thunder moving through the fabric like storms drifting through clouds. making a wearable sky, shifting with the world around it.",
          videoLink: ["https://www.youtube.com/shorts/a9rnBkYTPeY"],
        },
        {
          slug: "illusio-room",
          projectName: "Illusio Room",
          projectImage: "/images/koziza_hero.png",
          smallDescription: "",
          longDescription: "A white mini-room becomes a shifting canvas for AI-generated worlds. TouchDesigner maps moving imagery onto every surface, turning walls and furniture into a constantly changing environment. Music from Ableton Live drives the transformation, so the room feels alive; listening, reacting, and reshaping itself. The experience draws viewers into an illusion where space dissolves and reappears, showing how digital art can bend reality in beautiful ways.",
          videoLink: ["https://www.youtube.com/watch?v=R28DIH4onUE"],
        },
        {
          slug: "op-witch",
          projectName: "Overpowered Witch",
          projectImage: "/images/koziza_hero.png",
          smallDescription: "",
          longDescription: "Three LED screens glow in the dark, each carrying a rough, pixelated fragment of a tale. Together, they follow an over-powerful witch wandering through an echoing cave, chasing a treasure she can almost feel but never fully see. The story splinters across the three panels, inviting viewers to move, listen, and gather the pieces themselves. A 360° soundscape wraps around the room,footsteps, whispers, distant rumble. pulling the audience deeper into her search. Created and projected through TouchDesigner, the installation becomes a small myth told in shifting pixels and circling sound.",
          videoLink: ["https://www.youtube.com/watch?v=HaMYUEGHh5k"],
        },{
          slug: "appertains",
          projectName: "Appertains",
          projectImage: "/images/koziza_hero.png",
          smallDescription: "Short description for Projection",
          longDescription: "One of the three animations created in Blender and carried into Unreal Engine for the game 'Apparition', shown at Ars Electronica. A floating cube drifts downward, strikes the ground, and splits open, revealing a small sphere that begins to bounce from its hollow core. Each movement is matched by sound, triggered live through a 3D-printed, mountain-shaped keyboard, turning the animation into a small performance of impact, release, and echo.",
          videoLink: ["https://ars.electronica.art/panic/en/view/apparitions-20e38ddb450c81fbb7fad500a4d0e8d8/", "https://www.youtube.com/watch?v=98ITpDYFWIM","https://www.youtube.com/watch?v=62EvGglajpU","https://www.youtube.com/watch?v=w3Ws-foJujk"],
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
