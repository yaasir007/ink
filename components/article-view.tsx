"use client"

import useSWR from "swr"
import { formatDistanceToNow } from "date-fns"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"
import { CommentSection } from "@/components/comment-section"
import { Skeleton } from "@/components/ui/skeleton"

interface Comment {
  id: string
  author: string
  content: string
  createdAt: string
}

interface Article {
  id: string
  title: string
  content: string
  author: string
  createdAt: string
  comments: Comment[]
}

const fetcher = (url: string) => fetch(url).then((res) => res.json())

export function ArticleView({ id }: { id: string }) {
  const { data: article, isLoading, error } = useSWR<Article>(
    `/api/articles/${id}`,
    fetcher
  )

  if (isLoading) {
    return (
      <div className="flex flex-col gap-6">
        <Skeleton className="h-4 w-32" />
        <Skeleton className="h-10 w-3/4" />
        <div className="flex gap-4">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-4 w-20" />
        </div>
        <div className="flex flex-col gap-3 pt-8">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-2/3" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-5/6" />
        </div>
      </div>
    )
  }

  if (error || !article) {
    return (
      <div className="py-20 text-center">
        <p className="font-serif text-xl text-foreground">
          Article not found.
        </p>
        <Link
          href="/"
          className="mt-4 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to articles
        </Link>
      </div>
    )
  }

  return (
    <article>
      <Link
        href="/"
        className="flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to articles
      </Link>

      <header className="mt-8">
        <h1 className="font-serif text-3xl font-bold leading-tight text-foreground md:text-4xl lg:text-5xl text-balance">
          {article.title}
        </h1>
        <div className="mt-4 flex items-center gap-4 text-sm text-muted-foreground">
          <span className="font-medium text-foreground">{article.author}</span>
          <span className="text-border">|</span>
          <time dateTime={article.createdAt}>
            {formatDistanceToNow(new Date(article.createdAt), {
              addSuffix: true,
            })}
          </time>
        </div>
      </header>

      <div className="mt-10 border-t border-border pt-10">
        {article.content.split("\n\n").map((paragraph, i) => (
          <p
            key={i}
            className="mb-6 leading-relaxed text-foreground/80 last:mb-0"
          >
            {paragraph}
          </p>
        ))}
      </div>

      <CommentSection articleId={article.id} comments={article.comments} />
    </article>
  )
}
