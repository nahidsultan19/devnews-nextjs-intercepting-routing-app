import news from "@/public/data.json";
import { NextResponse } from "next/server";

export async function GET() {
  console.log("Data is loading...");
  return NextResponse.json(news);
}
