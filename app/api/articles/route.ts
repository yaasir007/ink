import { NextResponse } from "next/server"
import { getArticles, createArticle } from "@/lib/store"

export async function GET() {
  const articles = getArticles()
  return NextResponse.json(articles)
}

export async function POST(request: Request) {
  const body = await request.json()

  if (!body.title || !body.content || !body.author) {
    return NextResponse.json(
      { error: "Title, content, and author are required" },
      { status: 400 }
    )
  }

  const article = createArticle({
    title: body.title,
    content: body.content,
    author: body.author,
  })

  return NextResponse.json(article, { status: 201 })
}
