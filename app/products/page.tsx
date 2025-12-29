import ProductLayout from "./ProductLayout";

async function getProducts() {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/productRoute`,
    { cache: "no-store" }
  );

  return res.json(); // THIS IS AN ARRAY
}

export default async function ProductsPage() {
  const products = await getProducts(); // products IS ALREADY AN ARRAY

  return <ProductLayout products={products} />;
}
