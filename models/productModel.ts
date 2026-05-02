import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    price: { type: Number, required: true },
    description: { type: String, required: true },
    image: { type: String, required: true },
    images: { type: [String], default: [] },
    category: { type: String, required: true },
    date: { type: Date, default: Date.now },
  },
  { minimize: false }
);

if (mongoose.models.product) {
  delete mongoose.models.product;
}

const productModel = mongoose.model("product", productSchema);

export default productModel;
