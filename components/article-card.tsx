import Link from "next/link"
import { formatDistanceToNow } from "date-fns"
import { MessageSquare } from "lucide-react"

interface ArticleCardProps {
  id: string
  title: string
  excerpt: string
  author: string
  createdAt: string
  commentCount: number
}

export function ArticleCard({
  id,
  title,
  excerpt,
  author,
  createdAt,
  commentCount,
}: ArticleCardProps) {
  return (
    <article className="group border-b border-border py-8 last:border-b-0">
      <Link href={`/article/${id}`} className="block">
        <h2 className="font-serif text-2xl font-bold leading-tight text-foreground transition-colors group-hover:text-muted-foreground md:text-3xl text-balance">
          {title}
        </h2>
        <p className="mt-3 leading-relaxed text-muted-foreground text-pretty">
          {excerpt}
        </p>
        <div className="mt-4 flex items-center gap-4 text-sm text-muted-foreground">
          <span className="font-medium text-foreground">{author}</span>
          <span className="text-border">|</span>
          <time dateTime={createdAt}>
            {formatDistanceToNow(new Date(createdAt), { addSuffix: true })}
          </time>
          <span className="text-border">|</span>
          <span className="flex items-center gap-1">
            <MessageSquare className="h-3.5 w-3.5" />
            {commentCount}
          </span>
        </div>
      </Link>
    </article>
  )
}
