
import mongoose from "mongoose";
const postSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    body: { type: String }, 
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User" } 
  },
  { timestamps: true }
);
export default mongoose.model("Post", postSchema);
