import orderModel from "@/models/orderModel";
import userModel from "@/models/userModel";

// ----------------------
// PLACE ORDER
// ----------------------
export async function placeOrder(data: any) {
  const { userId, items, amount, address } = data;

  const newOrder = new orderModel({
    userId,
    items,
    amount,
    address,
  });

  await newOrder.save();

  // Clear cart
  await userModel.findByIdAndUpdate(userId, { cartData: {} });

  const successUrl = `${process.env.NEXT_PUBLIC_FRONTEND_URL}/verify?success=true&orderId=${newOrder._id}`;

  return {
    success: true,
    session_url: successUrl,
  };
}

// ----------------------
// GET ORDERS OF A USER
// ----------------------
export async function userOrders(data: any) {
  const { userId } = data;

  const orders = await orderModel.find({ userId });

  return { success: true, data: orders };
}

// ----------------------
// LIST ALL ORDERS (admin)
// ----------------------
export async function listOrders() {
  const orders = await orderModel.find({});
  return { success: true, data: orders };
}

// ----------------------
// UPDATE ORDER STATUS
// ----------------------
export async function updateStatus(data: any) {
  const { orderId, status } = data;

  await orderModel.findByIdAndUpdate(orderId, { status });

  return { success: true, message: "Status Updated" };
}
