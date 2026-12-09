// gib die ersten 24 Seriennamen als Json zurück
import { NextResponse } from "next/server";

export async function GET() {
  const id = Math.floor(Math.random() * 250) + 1;
  return NextResponse.json(id);
}