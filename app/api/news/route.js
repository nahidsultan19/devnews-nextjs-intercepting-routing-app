import news from "@/public/data.json";
import { NextResponse } from "next/server";

export async function GET() {
  console.log("Data is loading...");
  return NextResponse.json(news);
}

export async function POST(request) {
  const body = await request.json();

  const newNews = {
    id: news.length + 1,
    title: body.title,
    description: body.description,
  };

  return new Response(JSON.stringify(newNews), {
    headers: { "Content-Type": "application/json" },
    status: 201,
  });
}
