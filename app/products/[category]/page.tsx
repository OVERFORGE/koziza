import ProductLayout from "../ProductLayout";

interface PageProps {
  params: { category: string };
}

async function getProducts() {
  const res = await fetch(`${process.env.FROTNTEND_URL}/api/productRoute`, {
    cache: "no-store",
  });
  return res.json();
}

export default async function CategoryPage({ params }: PageProps) {
  const products = await getProducts();

  const filteredProducts = products.filter(
    (p: any) => p.category === params.category
  );

  return (
    <ProductLayout
      products={filteredProducts}
      activeCategory={params.category}
    />
  );
}
