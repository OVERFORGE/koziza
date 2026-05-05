import mongoose from "mongoose";

const commissionRequestSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  tier: { type: String, required: true },
  refs: { type: String, default: "" },
  details: { type: String, required: true },
  status: { type: String, enum: ["Pending", "Reviewing", "Accepted", "Declined"], default: "Pending" },
  date: { type: Date, default: Date.now },
});

const commissionRequestModel =
  mongoose.models.commissionRequest ||
  mongoose.model("commissionRequest", commissionRequestSchema);

export default commissionRequestModel;
