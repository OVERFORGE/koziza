import mongoose from "mongoose";

const commissionServiceSchema = new mongoose.Schema({
  emoji: { type: String, default: "🎨" },
  name: { type: String, required: true },
  price: { type: String, required: true },
  description: { type: String, required: true },
  time: { type: String, required: true },
  isActive: { type: Boolean, default: true },
  order: { type: Number, default: 0 },
}, { timestamps: true });

const commissionServiceModel =
  mongoose.models.commissionService ||
  mongoose.model("commissionService", commissionServiceSchema);

export default commissionServiceModel;
