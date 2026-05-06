import orderModel from "@/models/orderModel";
import userModel from "@/models/userModel";
import { sendOrderProcessingEmail, sendArtistNotificationEmail, sendOrderStatusUpdateEmail, sendArtistWhatsAppNotification } from "@/lib/notifications";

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
    status: "Processing"
  });

  await newOrder.save();

  // Clear cart
  await userModel.findByIdAndUpdate(userId, { cartData: {} });

  const user = await userModel.findById(userId);

  // Send Emails & WhatsApp (Non-blocking)
  if (user && user.email) {
    sendOrderProcessingEmail(user.email, newOrder._id.toString(), amount).catch(console.error);
    sendArtistWhatsAppNotification(newOrder._id.toString(), amount, user.name || address.firstName, user.email).catch(console.error);
  }
  sendArtistNotificationEmail(newOrder._id.toString(), amount).catch(console.error);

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

  const orders = await orderModel.find({ userId }).sort({ date: -1 });

  return { success: true, data: orders };
}

// ----------------------
// LIST ALL ORDERS (admin)
// ----------------------
export async function listOrders() {
  const orders = await orderModel.find({}).sort({ date: -1 });
  return { success: true, data: orders };
}

// ----------------------
// UPDATE ORDER STATUS
// ----------------------
export async function updateStatus(data: any) {
  const { orderId, status } = data;

  const order = await orderModel.findByIdAndUpdate(orderId, { status });
  if (order) {
    const user = await userModel.findById(order.userId);
    if (user && user.email) {
      let pickupInfo;
      if (status === "Ready for pickup") {
        const settingsModel = (await import("@/models/settingsModel")).default;
        const locationSetting = await settingsModel.findOne({ key: "artistLocation" });
        if (locationSetting && locationSetting.value) {
          pickupInfo = {
            lat: locationSetting.value.lat,
            lng: locationSetting.value.lng,
            textAddress: locationSetting.value.textAddress,
            phone: process.env.ARTIST_WHATSAPP_NUMBER || "+97433377691"
          };
        }
      }
      sendOrderStatusUpdateEmail(user.email, orderId, status, pickupInfo).catch(console.error);
    }
  }

  return { success: true, message: "Status Updated" };
}
