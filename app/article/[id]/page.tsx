import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { ArticleView } from "@/components/article-view"

export const metadata = {
  title: "Article | Ink",
  description: "Read this article on Ink",
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-12">
        <ArticleView id={id} />
      </main>
      <SiteFooter />
    </div>
  )
}
