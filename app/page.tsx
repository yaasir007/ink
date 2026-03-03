import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { ArticleList } from "@/components/article-list"

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-12">
        <div className="mb-12">
          <p className="font-serif text-lg leading-relaxed text-muted-foreground italic">
            {
              "A quiet corner of the internet for thoughtful writing and honest conversation."
            }
          </p>
        </div>
        <ArticleList />
      </main>
      <SiteFooter />
    </div>
  )
}
