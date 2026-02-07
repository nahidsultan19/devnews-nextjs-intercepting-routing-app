import news from "@/public/data.json";
import { NextResponse } from "next/server";

export async function GET(request, { params }) {
  const newsId = params?.id;
  const singleNews = news.find((item) => item.id.toString() === newsId);
  return NextResponse.json(singleNews);
}

export async function PATCH(request, { params }) {
  const body = await request.json();
  const newsId = params.id;

  const index = news.findIndex((item) => item.id.toString() === newsId);

  if (index === -1) {
    return NextResponse.json({ message: "News not found" }, { status: 404 });
  }

  news[index] = {
    ...news[index],
    ...body,
  };

  return NextResponse.json(news[index]);
}

export async function DELETE(request, { params }) {
  const newsId = params?.id;
  const newsIndex = news.findIndex((item) => item.id.toString() === newsId);

  const newsToDelete = news[newsIndex];

  news.splice(newsIndex, 1);

  return NextResponse.json(newsToDelete);
}
