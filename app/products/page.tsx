import ProductLayout from "./ProductLayout";

async function getProducts() {
  const res = await fetch(`${process.env.FRONTEND_URL}/api/productRoute`, {
    cache: "no-store",
  });
  return res.json();
}

export default async function ProductsPage() {
  const products = await getProducts();

  return <ProductLayout products={products} />;
}
