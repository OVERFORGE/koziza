import userModel from "@/models/userModel";

// add to cart
export async function addToCart(data: any) {
  const { userId, itemId } = data;

  const user = await userModel.findById(userId);
  if (!user) return { success: false, message: "User not found" };

  let cartData = user.cartData || {};

  if (!cartData[itemId]) cartData[itemId] = 1;
  else cartData[itemId] += 1;

  await userModel.findByIdAndUpdate(userId, { cartData });

  return { success: true, message: "Product Added to Cart" };
}

// remove from cart
export async function removeFromCart(data: any) {
  const { userId, itemId } = data;

  const user = await userModel.findById(userId);
  if (!user) return { success: false, message: "User not found" };

  let cartData = user.cartData || {};

  if (cartData[itemId] > 1) {
    cartData[itemId] -= 1;
  } else {
    delete cartData[itemId];
  }

  await userModel.findByIdAndUpdate(userId, { cartData });

  return { success: true, message: "Product Removed from Cart" };
}

// get cart
export async function getCart(data: any) {
  const { userId } = data;

  const user = await userModel.findById(userId);
  if (!user) return { success: false, message: "User not found" };

  return { success: true, cartData: user.cartData };
}
