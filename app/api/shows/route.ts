// gib die ersten 24 Seriennamen als Json zurück
import { NextResponse } from "next/server";

export async function GET() {
  const res = await fetch("https://api.tvmaze.com/shows");
  const shows = await res.json();
  const showNames = shows.slice(0, 24).map((show: any) => show.name);
  return NextResponse.json(showNames);
}