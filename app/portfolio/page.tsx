import Image from "next/image";
import Link from "next/link";

export default function Page() {
  const projects = [
    {
      categoryName: "Video Tracking",
      projectList: [
        {
          slug: "jelly-fish",
          projectName: "Jelly Fish",
          projectImage: "/images/koziza_hero.png",
          smallDescription:
            "Lorem ipsum dolor sit amet consectetur adipisicing elit. Facere maiores molestias perspiciatis natus ad quod amet id, ut molestiae nulla qui ullam praesentium fuga explicabo quibusdam est iusto itaque. Ipsa labore ab eaque fuga amet dolore, nam doloribus omnis. Asperiores quae numquam commodi! Laborum quas ad accusantium maiores eius accusamus?",
          longDescription: "",
        },
        {
          slug: "vr-glitter",
          projectName: "VR Glitter",
          projectImage: "/images/koziza_hero.png",
          smallDescription: "",
        },
        {
          slug: "projection",
          projectName: "Projection",
          projectImage: "/images/koziza_hero.png",
          smallDescription: "",
        },
      ],
    },
    {
      categoryName: "Video Tracking",
      projectList: [
        {
          slug: "jelly-fish",
          projectName: "Jelly Fish",
          projectImage: "/images/koziza_hero.png",
          smallDescription:
            "Lorem ipsum dolor sit amet consectetur adipisicing elit. Facere maiores molestias perspiciatis natus ad quod amet id, ut molestiae nulla qui ullam praesentium fuga explicabo quibusdam est iusto itaque. Ipsa labore ab eaque fuga amet dolore, nam doloribus omnis. Asperiores quae numquam commodi! Laborum quas ad accusantium maiores eius accusamus?",
          longDescription: "",
        },
        {
          slug: "vr-glitter",
          projectName: "VR Glitter",
          projectImage: "/images/koziza_hero.png",
          smallDescription: "",
        },
        {
          slug: "projection",
          projectName: "Projection",
          projectImage: "/images/koziza_hero.png",
          smallDescription: "",
        },
      ],
    },
  ];

  return (
    <div className="bg-bbg-pink min-h-screen font-pixelatedSmall">
      <div className="mx-6 md:mx-25 pt-80">
        <h1 className="font-pixelatedLarge text-3xl md:text-5xl lg:text-7xl text-center">
          PORTFOLIO
        </h1>

        {projects.map((category) => (
          <div key={category.categoryName} className="mt-16">
            <h2 className="text-2xl md:text-4xl text-bbg-darkestpink font-bold mb-6">
              {category.categoryName}
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 bg-bbg-darkpink px-4 py-4 rounded-md mb-10">
              {category.projectList.map((project) => (
                <Link
                  key={project.slug}
                  href={`/portfolio/${project.slug}`}
                  className="bg-white rounded-xl shadow-md p-4 hover:shadow-xl hover:-translate-y-1 transition cursor-pointer"
                >
                  <div className="w-full h-50 bg-gray-200 rounded-lg overflow-hidden relative">
                    <Image
                      src={project.projectImage}
                      alt={project.projectName}
                      fill
                      className="object-cover"
                    />
                  </div>

                  <h3 className="mt-4 text-xl font-bold text-bbg-darkestpink">
                    {project.projectName}
                  </h3>
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
