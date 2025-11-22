interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params; // Must unwrap the Promise

  return (
    <div className="min-h-screen bg-bbg-pink pt-40 p-6 px-6 md:px-25 pt-80">
      <h1 className="text-4xl font-bold">{slug.toUpperCase()}</h1>

      <p className="mt-4 text-lg">
        This is the project detail page for <b>{slug}</b>.
      </p>
    </div>
  );
}
