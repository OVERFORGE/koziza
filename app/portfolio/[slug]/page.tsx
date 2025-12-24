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
          videoLink: [{ link: "", videoDescription: "" }],
          subVideoLink: [{ link: "", videoDescription: "" }],
        },
        {
          slug: "neko-pet-caretaker",
          projectName: "Neko Pet Caretaker",
          projectImage: "/images/neko-pet-caretaker.png",
          smallDescription: "Short description for VR Glitter",
          longDescription:
            "A conceptual 3D Blender design of a cat-shaped robot, built as a gentle caretaker for infant pets. Its delicate form houses a cozy bed with temperature control, flanked by food and water containers. Integrated AI monitors weather, adjusts the climate, refills supplies, and communicates with the owner as needed. The design blends functionality and empathy, imagining a robotic companion that nurtures and protects with thoughtful intelligence.",
          videoLink: [
            {
              link: "https://www.youtube.com/watch?v=hsE8mVQqku8",
              videoDescription: "",
            },
          ],
          subVideoLink: [
            {
              link: "https://www.youtube.com/shorts/PMrOA6-n1rQ",
              videoDescription: "",
            },
          ],
        },
        {
          slug: "eye-angel",
          projectName: "Eye Angel",
          projectImage: "/images/koziza_hero.png",
          smallDescription: "Short description for Projection",
          longDescription: "Full details about Projection project...",
          videoLink: [{ link: "", videoDescription: "" }],
          subVideoLink: [{ link: "", videoDescription: "" }],
        },
        {
          slug: "dancing-apocalypse",
          projectName: "Dancing Apocalypse",
          projectImage: "/images/dancing-apocalypse.png",
          smallDescription: "Short description for Projection",
          longDescription:
            "On planet 305, slow and sleepy aliens drift through life. Except Sosa, the one hyper creature in a world that moves like syrup. The Blender animation follows Sosa throwing a tiny party, vibing to the “rat meme” dance with chaotic joy, until a grumpy alien hears the noise, investigates, and finally smacks Sosa right out of the frame. A small comedic skit, it embraces meme culture and shows how these digital jokes can be reshaped, reimagined, and brought to life in new, unexpected ways.",
          videoLink: [
            {
              link: "https://www.youtube.com/watch?v=VYqHX0bC4Kw",
              videoDescription: "",
            },
          ],
          subVideoLink: [
            {
              link: "https://www.youtube.com/watch?v=ysXOJOdRclM",
              videoDescription: "",
            },
            {
              link: "https://www.youtube.com/watch?v=we8LlKjTET0",
              videoDescription: "",
            },
            {
              link: "https://www.youtube.com/watch?v=S-KuClMs7AI",
              videoDescription: "",
            },
            {
              link: "https://www.youtube.com/watch?v=LDS6X7dK3AY",
              videoDescription: "",
            },
            {
              link: "https://www.youtube.com/watch?v=_yL04hYgUXc",
              videoDescription: "",
            },
          ],
        },
        {
          slug: "zonut",
          projectName: "Zonut",
          projectImage: "/images/koziza_hero.png",
          smallDescription: "Short description for Projection",
          longDescription: "Full details about Projection project...",
          videoLink: [{ link: "", videoDescription: "" }],
          subVideoLink: [{ link: "", videoDescription: "" }],
        },
        {
          slug: "3D-nail-rings",
          projectName: "3D Nail Rings",
          projectImage: "/images/koziza_hero.png",
          smallDescription: "Short description for Projection",
          longDescription:
            "A 3D-printed modular nail set, designed like rings with a special socket and replaceable parts to adjust nail length. This project offers a practical solution for the age-old dilemma many women face: balancing long nails with everyday tasks. The nails can be customized for different activities (or removed entirely) combining convenience, style, and flexibility in one wearable system.",
          videoLink: [
            {
              link: "https://www.youtube.com/shorts/BgAdAn-FT2k",
              videoDescription: "",
            },
          ],
          subVideoLink: [{ link: "", videoDescription: "" }],
        },
        {
          slug: "one-eyed-angel",
          projectName: "1-Eyed Angel",
          projectImage: "/images/one-eyed-angel.png",
          smallDescription: "Short description for Projection",
          longDescription:
            "A 2D Blender environment combines strange objects to create a mischievous, angel-like creature. Repetitive renders are assembled into a stop-motion–style virtual animation, later enhanced with AI frame interpolation. The piece celebrates how randomness and experimentation can spark new forms, showing the limitless reach of imagination when disparate elements come together.",
          videoLink: [
            {
              link: "https://www.youtube.com/watch?v=AwZM9e0eLcM",
              videoDescription: "",
            },
          ],
          subVideoLink: [{ link: "", videoDescription: "" }],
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
          videoLink: [{ link: "", videoDescription: "" }],
          subVideoLink: [{ link: "", videoDescription: "" }],
        },
        {
          slug: "projection",
          projectName: "Projection",
          projectImage: "/images/koziza_hero.png",
          smallDescription: "",
          longDescription: "",
          videoLink: [{ link: "", videoDescription: "" }],
          subVideoLink: [{ link: "", videoDescription: "" }],
        },
        {
          slug: "triangle-maze",
          projectName: "Triangle Maze",
          projectImage: "/images/triangle-maze.png",
          smallDescription: "",
          longDescription:
            "An endless stream of generated triangles blooms and collapses in constant motion, overlapping until they form a soft hallucination of shifting geometry. Each shape rises and fades in sync with the music. beats spark new triangles, melodies pull them into motion.As the sound grows livelier, the visuals multiply, surrounding the viewer in a pulse-driven world that feels alive, responsive, and immersive.",
          videoLink: [
            {
              link: "https://www.youtube.com/watch?v=Jq0AB93pY4U",
              videoDescription: "",
            },
          ],
          subVideoLink: [{ link: "", videoDescription: "" }],
        },
        {
          slug: "potato-pasta",
          projectName: "Potato Pasta",
          projectImage: "/images/potato-pasta.png",
          smallDescription: "",
          longDescription:
            "A stop motion animation of a crocheted potatoe rolls onto a plate, only to notice a string of imperfections. Obsessed, it begins pulling and unraveling itself, eventually destroyeing itself and transforming into something completely different. A pasta filled with meatballs! losing its original identity in the process. Dramatic yet whimsical, the animation explores how fixation on our flaws can lead to self-destruction, turning curiosity about imperfection into a complete ruining of oneself.",
          videoLink: [
            {
              link: "https://www.youtube.com/watch?v=GhVNTASkjEg",
              videoDescription: "",
            },
          ],
          subVideoLink: [{ link: "", videoDescription: "" }],
        },
        {
          slug: "baby-fever-dream",
          projectName: "Baby Fever Dream",
          projectImage: "/images/koziza_hero.png",
          smallDescription: "",
          longDescription:
            "A remix of Fairuz’s famous lullaby “Yalla Tnam,” reimagined with new beats and a transformed musical track, showcasing how huge differencemusic it can effect the music vibe.The accompanying animation explores what a baby’s dreams might look like, capturing the vastness of their imagination. Using real-life objects and green screens, the footage is edited in Premiere to craft surreal, fever-dream visuals that float between whimsy and wonder.",
          videoLink: [
            {
              link: "https://www.youtube.com/watch?v=GhVNTASkjEg",
              videoDescription: "",
            },
          ],
          subVideoLink: [{ link: "", videoDescription: "" }],
        },
        {
          slug: "fps-animation",
          projectName: "FPS Animation",
          projectImage: "/images/koziza_hero.png",
          smallDescription: "",
          longDescription:
            "A video filmed in a dark room shows only hands in motion, then manipulated with frame rates to create overlapping, hallucinatory trails. The piece explores how reality can be bent, revealing that videos are just a sequence of still images, moments our eyes alone cannot fully perceive.",
          videoLink: [
            {
              link: "https://www.youtube.com/shorts/kzcq_lk6SD4",
              videoDescription: "",
            },
          ],
          subVideoLink: [{ link: "", videoDescription: "" }],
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
          longDescription:
            "Sonic machines powered by DC motors and solenoids inspired by the of amusement park rides (an octopus bounce, a merry-go-round) turning motion into music. Sounds are generated in Ableton, while the physical speed of the machines can be adjusted for interactive play. The installation captures the joy and energy of amusement parks, showing how music and motion are inseparably linked to the thrill of these spaces.",
          videoLink: [
            {
              link: "https://www.youtube.com/watch?v=a5iEZ51vj34",
              videoDescription: "",
            },
          ],
          subVideoLink: [{ link: "", videoDescription: "" }],
        },
        {
          slug: "thunderstorm",
          projectName: "Thunderstorm",
          projectImage: "/images/koziza_hero.png",
          smallDescription: "",
          longDescription:
            "A cloud-shaped dress where fashion meets technology. Soft, sky-inspired forms hide LEDs wired to an Arduino heart, waiting to come alive. When high-pitched sounds ring out, sensors awaken the light within. flashes of thunder moving through the fabric like storms drifting through clouds. making a wearable sky, shifting with the world around it.",
          videoLink: [
            {
              link: "https://www.youtube.com/shorts/a9rnBkYTPeY",
              videoDescription: "",
            },
          ],
          subVideoLink: [{ link: "", videoDescription: "" }],
        },
        {
          slug: "illusio-room",
          projectName: "Illusio Room",
          projectImage: "/images/illusio-room.png",
          smallDescription: "",
          longDescription:
            "A white mini-room becomes a shifting canvas for AI-generated worlds. TouchDesigner maps moving imagery onto every surface, turning walls and furniture into a constantly changing environment. Music from Ableton Live drives the transformation, so the room feels alive; listening, reacting, and reshaping itself. The experience draws viewers into an illusion where space dissolves and reappears, showing how digital art can bend reality in beautiful ways.",
          videoLink: [
            {
              link: "https://www.youtube.com/watch?v=R28DIH4onUE",
              videoDescription: "",
            },
          ],
          subVideoLink: [{ link: "", videoDescription: "" }],
        },
        {
          slug: "op-witch",
          projectName: "Overpowered Witch",
          projectImage: "/images/op-witch.png",
          smallDescription: "",
          longDescription:
            "Three LED screens glow in the dark, each carrying a rough, pixelated fragment of a tale. Together, they follow an over-powerful witch wandering through an echoing cave, chasing a treasure she can almost feel but never fully see. The story splinters across the three panels, inviting viewers to move, listen, and gather the pieces themselves. A 360° soundscape wraps around the room,footsteps, whispers, distant rumble. pulling the audience deeper into her search. Created and projected through TouchDesigner, the installation becomes a small myth told in shifting pixels and circling sound.",
          videoLink: [
            {
              link: "https://www.youtube.com/watch?v=HaMYUEGHh5k",
              videoDescription: "",
            },
          ],
          subVideoLink: [{ link: "", videoDescription: "" }],
        },
        {
          slug: "appertains",
          projectName: "Appertains",
          projectImage: "/images/appertains.png",
          smallDescription: "Short description for Projection",
          longDescription: "",
          videoLink: [
            {
              link: "https://ars.electronica.art/panic/en/view/apparitions-20e38ddb450c81fbb7fad500a4d0e8d8/",
              image: "",
              videoDescription: "",
            },
            {
              link: "https://www.youtube.com/watch?v=98ITpDYFWIM",
              videoDescription:
                "A floating cube drifts downward, strikes the ground, and splits open, revealing a small sphere that begins to bounce from its hollow core.",
            },
            {
              link: "https://www.youtube.com/watch?v=62EvGglajpU",
              videoDescription:
                "A floating sphere spins in air and it spilts to small 'atoms' and pings back into a seamless loop.",
            },
            {
              link: "https://www.youtube.com/watch?v=w3Ws-foJujk",
              videoDescription:
                "Water is dripping from the ceiling filling into an invisible cube, inside a hallow space.",
            },
          ],
          subVideoLink: [{ link: "", videoDescription: "" }],
        },
        {
          slug: "endless-whispers",
          projectName: "Endless Whispers",
          projectImage: "/images/endless-whispers.png",
          smallDescription: "Short description for Projection",
          longDescription:
            "In this installation, six mouths represent different emotional voices. Their whispers blend and interrupt each other, mirroring how our thoughts often compete for attention. This experience reflects the mental overload many neurodivergent people, especially those with ADHD, deal with daily. Our goal is to give viewers a small, empathetic glimpse into this fast-shifting inner landscape.",
          videoLink: [
            {
              link: "https://www.youtube.com/watch?v=EPmMvgA4XE4",
              videoDescription: "",
            },
          ],
          subVideoLink: [{ link: "", videoDescription: "" }],
        },
      ],
    },
  ];

  const allProjects = projects.flatMap((cat) => cat.projectList);
  const project = allProjects.find((p) => p.slug === slug);

  if (!project) {
    return (
      <div className="min-h-screen bg-bbg-pink pt-40 p-6">
        <h1 className="text-3xl font-bold">Project Not Found</h1>
        <p className="mt-4 text-lg">No project matches: {slug}</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bbg-pink pt-20 md:pt-80 p-6 md:px-25 mt-10">
      <div className="flex flex-col md:flex-row w-full gap-10 md:gap-20 ">
        <div className="md:w-1/3">
          <div className="w-full  rounded-lg overflow-hidden bg-white shadow-md">
            <img
              src={project.projectImage}
              alt={project.projectName}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
        <div className="md:w-2/3">
          <h1 className="font-pixelatedLarge text-3xl md:text-5xl font-bold mb-6">
            {project.projectName}
          </h1>

          {project.longDescription && (
            <p className="font-pixelatedSmall mt-4 text-sm md:text-md text-bbg-darkestpink leading-relaxed">
              {project.longDescription}
            </p>
          )}
        </div>
      </div>

      {project.videoLink.length > 0 && (
        <div className="mt-8">
          <h3 className="font-pixelatedSmall text-xl font-bold mb-3">
            Project Videos
          </h3>
          <ul
            className="
    grid
    grid-cols-1
    sm:grid-cols-2
    lg:grid-cols-4
    gap-4
    bg-bbg-darkerpink
    px-3
    py-3
    rounded-md
  "
          >
            {project.videoLink.map((url, index) =>
              url ? (
                <div
                  key={index}
                  className="w-[300px] bg-white flex flex-col p-2 rounded-md"
                >
                  <iframe
                    width="284"
                    height="200"
                    className="rounded-md"
                    src={url.link.replace("watch?v=", "embed/")}
                    title={`Video ${index + 1}`}
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  ></iframe>

                  {url.videoDescription && (
                    <p className="font-pixelatedSmall text-sm text-bbg-darkestpink mt-2">
                      {url.videoDescription}{" "}
                    </p>
                  )}
                </div>
              ) : null
            )}
          </ul>
        </div>
      )}
      {project.subVideoLink.length > 0 &&
        project.subVideoLink[0].link != "" &&
        !project.subVideoLink[0].link.includes("shorts") && (
          <div className="mt-8">
            <h3 className="font-pixelatedSmall text-xl font-bold mb-3">
              Project Sub Videos
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 bg-bbg-darkerpink px-3 py-3 rounded-md">
              {project.subVideoLink.map((url, index) =>
                url.link != "" ? (
                  <div
                    key={index}
                    className="w-[300px] bg-white flex flex-col p-2 rounded-md"
                  >
                    <iframe
                      width="284"
                      height="200"
                      className="rounded-md"
                      src={url.link.replace("watch?v=", "embed/")}
                      title={`Video ${index + 1}`}
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                    ></iframe>

                    {url.videoDescription && (
                      <p className="font-pixelatedSmall text-sm text-bbg-darkestpink mt-2">
                        {url.videoDescription}{" "}
                      </p>
                    )}
                  </div>
                ) : null
              )}
            </ul>
          </div>
        )}
    </div>
  );
}
