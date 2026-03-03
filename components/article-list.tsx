"use client"

import useSWR from "swr"
import { ArticleCard } from "@/components/article-card"
import { Skeleton } from "@/components/ui/skeleton"

interface Article {
  id: string
  title: string
  excerpt: string
  author: string
  createdAt: string
  comments: { id: string }[]
}

const fetcher = (url: string) => fetch(url).then((res) => res.json())

export function ArticleList() {
  const { data: articles, isLoading } = useSWR<Article[]>(
    "/api/articles",
    fetcher
  )

  if (isLoading) {
    return (
      <div className="flex flex-col gap-8">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="border-b border-border py-8 last:border-b-0">
            <Skeleton className="h-8 w-3/4" />
            <Skeleton className="mt-3 h-4 w-full" />
            <Skeleton className="mt-2 h-4 w-2/3" />
            <div className="mt-4 flex gap-4">
              <Skeleton className="h-4 w-24" />
              <Skeleton className="h-4 w-20" />
            </div>
          </div>
        ))}
      </div>
    )
  }

  if (!articles || articles.length === 0) {
    return (
      <div className="py-20 text-center">
        <p className="font-serif text-xl text-muted-foreground">
          No articles yet.
        </p>
        <p className="mt-2 text-sm text-muted-foreground">
          Be the first to write something.
        </p>
      </div>
    )
  }

  return (
    <div>
      {articles.map((article) => (
        <ArticleCard
          key={article.id}
          id={article.id}
          title={article.title}
          excerpt={article.excerpt}
          author={article.author}
          createdAt={article.createdAt}
          commentCount={article.comments.length}
        />
      ))}
    </div>
  )
}
