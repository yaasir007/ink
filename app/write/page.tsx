import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { WriteForm } from "@/components/write-form"

export const metadata = {
  title: "Write | Ink",
  description: "Write a new article on Ink",
}

export default function WritePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-12">
        <WriteForm />
      </main>
      <SiteFooter />
    </div>
  )
}
