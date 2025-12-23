export async function getProducts() {
  const res = await fetch(`${process.env.FRONTEND_URL}/api/productRoute`, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch products");
  }

  return res.json();
}
