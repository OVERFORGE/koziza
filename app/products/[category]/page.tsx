import ProductLayout from "../ProductLayout";

interface PageProps {
  params: Promise<{ category: string }>;
}

async function getProducts() {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/productRoute`,
    { cache: "no-store" }
  );

  return res.json(); // ARRAY
}

export default async function CategoryPage({ params }: PageProps) {
  const { category } = await params; // ✅ IMPORTANT
  const products = await getProducts();

  const filteredProducts = products.filter(
    (p: any) =>
      p.category &&
      p.category.toLowerCase() === category.toLowerCase()
  );

  return (
    <ProductLayout
      products={filteredProducts}
      activeCategory={category}
    />
  );
}
