import mongoose from "mongoose";

const PlaylistSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  coverImage: String
});

export default mongoose.models.Playlist ||
  mongoose.model("Playlist", PlaylistSchema);
