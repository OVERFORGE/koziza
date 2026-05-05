import mongoose from "mongoose";

const contactMessageSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  message: { type: String, required: true },
  type: { type: String, enum: ["general", "commission"], default: "general" },
  status: { type: String, enum: ["Unread", "Read", "Replied"], default: "Unread" },
  adminReply: { type: String, default: "" },
  date: { type: Date, default: Date.now },
});

const contactMessageModel =
  mongoose.models.contactMessage ||
  mongoose.model("contactMessage", contactMessageSchema);

export default contactMessageModel;
