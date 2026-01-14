import { NextResponse } from "next/server";
import { connectDB } from "../../../lib/mongodb";
import Playlist from "../../../models/Playlist";

export async function GET() {
  try {
    await connectDB();
    const playlists = await Playlist.find();
    return NextResponse.json(playlists);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch playlists" },
      { status: 500 }
    );
  }
}
