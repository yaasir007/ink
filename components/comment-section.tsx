"use client"

import { useState } from "react"
import { formatDistanceToNow } from "date-fns"
import { Loader2, MessageSquare } from "lucide-react"
import { mutate } from "swr"

interface Comment {
  id: string
  author: string
  content: string
  createdAt: string
}

interface CommentSectionProps {
  articleId: string
  comments: Comment[]
}

export function CommentSection({ articleId, comments }: CommentSectionProps) {
  const [author, setAuthor] = useState("")
  const [content, setContent] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState("")

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError("")

    if (!author.trim() || !content.trim()) {
      setError("Name and comment are required.")
      return
    }

    setIsSubmitting(true)

    try {
      const res = await fetch(`/api/articles/${articleId}/comments`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          author: author.trim(),
          content: content.trim(),
        }),
      })

      if (!res.ok) {
        throw new Error("Failed to post comment")
      }

      setContent("")
      mutate(`/api/articles/${articleId}`)
    } catch {
      setError("Something went wrong. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section className="mt-16 border-t border-border pt-12">
      <div className="flex items-center gap-2">
        <MessageSquare className="h-5 w-5 text-foreground" />
        <h2 className="font-serif text-xl font-bold text-foreground">
          {comments.length === 0
            ? "No comments yet"
            : `${comments.length} comment${comments.length !== 1 ? "s" : ""}`}
        </h2>
      </div>

      {/* Comment Form */}
      <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-4">
        {error && (
          <div className="border border-foreground bg-foreground/5 px-4 py-3 text-sm text-foreground">
            {error}
          </div>
        )}
        <div className="flex flex-col gap-2">
          <label
            htmlFor="comment-author"
            className="text-xs font-medium tracking-widest text-muted-foreground uppercase"
          >
            Your name
          </label>
          <input
            id="comment-author"
            type="text"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            placeholder="Enter your name"
            className="border-b border-border bg-transparent py-2 text-sm text-foreground placeholder:text-muted-foreground/50 focus:border-foreground focus:outline-none"
          />
        </div>
        <div className="flex flex-col gap-2">
          <label
            htmlFor="comment-content"
            className="text-xs font-medium tracking-widest text-muted-foreground uppercase"
          >
            Comment
          </label>
          <textarea
            id="comment-content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Share your thoughts..."
            rows={4}
            className="resize-none border-b border-border bg-transparent py-2 text-sm leading-relaxed text-foreground placeholder:text-muted-foreground/50 focus:border-foreground focus:outline-none"
          />
        </div>
        <div className="flex justify-end">
          <button
            type="submit"
            disabled={isSubmitting}
            className="flex items-center gap-2 border border-foreground bg-foreground px-5 py-2 text-sm font-medium text-background transition-colors hover:bg-background hover:text-foreground disabled:opacity-50"
          >
            {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" />}
            {isSubmitting ? "Posting..." : "Post comment"}
          </button>
        </div>
      </form>

      {/* Comments List */}
      {comments.length > 0 && (
        <div className="mt-12 flex flex-col gap-0">
          {comments.map((comment) => (
            <div
              key={comment.id}
              className="border-t border-border py-6 first:border-t-0"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center border border-foreground text-xs font-bold text-foreground">
                  {comment.author.charAt(0).toUpperCase()}
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">
                    {comment.author}
                  </p>
                  <time className="text-xs text-muted-foreground">
                    {formatDistanceToNow(new Date(comment.createdAt), {
                      addSuffix: true,
                    })}
                  </time>
                </div>
              </div>
              <p className="mt-3 pl-11 text-sm leading-relaxed text-muted-foreground">
                {comment.content}
              </p>
            </div>
          ))}
        </div>
      )}
    </section>
  )
}
