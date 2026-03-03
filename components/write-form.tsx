"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { ArrowLeft, Loader2 } from "lucide-react"
import Link from "next/link"

export function WriteForm() {
  const router = useRouter()
  const [title, setTitle] = useState("")
  const [author, setAuthor] = useState("")
  const [content, setContent] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState("")

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError("")

    if (!title.trim() || !author.trim() || !content.trim()) {
      setError("All fields are required.")
      return
    }

    setIsSubmitting(true)

    try {
      const res = await fetch("/api/articles", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: title.trim(), author: author.trim(), content: content.trim() }),
      })

      if (!res.ok) {
        throw new Error("Failed to publish article")
      }

      const article = await res.json()
      router.push(`/article/${article.id}`)
    } catch {
      setError("Something went wrong. Please try again.")
      setIsSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-8">
      <Link
        href="/"
        className="flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to articles
      </Link>

      <div>
        <h1 className="font-serif text-3xl font-bold text-foreground md:text-4xl">
          Write an article
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Share your thoughts with the world.
        </p>
      </div>

      {error && (
        <div className="border border-foreground bg-foreground/5 px-4 py-3 text-sm text-foreground">
          {error}
        </div>
      )}

      <div className="flex flex-col gap-2">
        <label htmlFor="author" className="text-xs font-medium tracking-widest text-muted-foreground uppercase">
          Your name
        </label>
        <input
          id="author"
          type="text"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          placeholder="Enter your name"
          className="border-b border-border bg-transparent py-3 text-foreground placeholder:text-muted-foreground/50 focus:border-foreground focus:outline-none"
        />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="title" className="text-xs font-medium tracking-widest text-muted-foreground uppercase">
          Title
        </label>
        <input
          id="title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Give your article a title"
          className="border-b border-border bg-transparent py-3 font-serif text-2xl font-bold text-foreground placeholder:text-muted-foreground/50 focus:border-foreground focus:outline-none"
        />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="content" className="text-xs font-medium tracking-widest text-muted-foreground uppercase">
          Content
        </label>
        <textarea
          id="content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Start writing..."
          rows={16}
          className="resize-none border-b border-border bg-transparent py-3 leading-relaxed text-foreground placeholder:text-muted-foreground/50 focus:border-foreground focus:outline-none"
        />
      </div>

      <div className="flex items-center justify-between border-t border-border pt-6">
        <p className="text-xs text-muted-foreground">
          {content.length > 0
            ? `${content.split(/\s+/).filter(Boolean).length} words`
            : "0 words"}
        </p>
        <button
          type="submit"
          disabled={isSubmitting}
          className="flex items-center gap-2 border border-foreground bg-foreground px-6 py-2.5 text-sm font-medium text-background transition-colors hover:bg-background hover:text-foreground disabled:opacity-50"
        >
          {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" />}
          {isSubmitting ? "Publishing..." : "Publish"}
        </button>
      </div>
    </form>
  )
}
