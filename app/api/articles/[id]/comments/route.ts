import { NextResponse } from "next/server"
import { addComment } from "@/lib/store"

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const body = await request.json()

  if (!body.author || !body.content) {
    return NextResponse.json(
      { error: "Author and content are required" },
      { status: 400 }
    )
  }

  const comment = addComment(id, {
    author: body.author,
    content: body.content,
  })

  if (!comment) {
    return NextResponse.json({ error: "Article not found" }, { status: 404 })
  }

  return NextResponse.json(comment, { status: 201 })
}
