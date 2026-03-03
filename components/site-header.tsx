import Link from "next/link"
import { PenLine } from "lucide-react"

export function SiteHeader() {
  return (
    <header className="border-b border-border">
      <div className="mx-auto flex max-w-3xl items-center justify-between px-6 py-6">
        <Link href="/" className="group">
          <h1 className="font-serif text-2xl font-bold tracking-tight text-foreground">
            Ink
          </h1>
          <p className="text-xs tracking-widest text-muted-foreground uppercase">
            A place for words
          </p>
        </Link>
        <Link
          href="/write"
          className="flex items-center gap-2 border border-foreground bg-foreground px-4 py-2 text-sm font-medium text-background transition-colors hover:bg-background hover:text-foreground"
        >
          <PenLine className="h-4 w-4" />
          Write
        </Link>
      </div>
    </header>
  )
}
