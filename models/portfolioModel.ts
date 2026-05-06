import mongoose from "mongoose";

const videoLinkSchema = new mongoose.Schema({
  link: { type: String, default: "" },
  videoDescription: { type: String, default: "" },
});

const portfolioSchema = new mongoose.Schema({
  categoryName: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  projectName: { type: String, required: true },
  projectImage: { type: String, required: true },
  smallDescription: { type: String, default: "" },
  longDescription: { type: String, default: "" },
  videoLink: [videoLinkSchema],
  subVideoLink: [videoLinkSchema],
  date: { type: Date, default: Date.now },
});

const portfolioModel =
  mongoose.models.portfolio || mongoose.model("portfolio", portfolioSchema);
export default portfolioModel;
