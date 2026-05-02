import mongoose from "mongoose";

const guestbookSchema = new mongoose.Schema({
  name: { type: String, required: true },
  message: { type: String, required: true },
  date: { type: Date, default: Date.now },
});

if (mongoose.models.guestbook) {
  delete mongoose.models.guestbook;
}

const guestbookModel = mongoose.model("guestbook", guestbookSchema);

export default guestbookModel;
