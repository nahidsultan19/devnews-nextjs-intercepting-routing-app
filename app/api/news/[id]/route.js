import news from "@/public/data.json";
import { NextResponse } from "next/server";

export async function GET(request, { params }) {
  const newsId = params?.id;
  const singleNews = news.find((item) => item.id.toString() === newsId);
  return NextResponse.json(singleNews);
}
