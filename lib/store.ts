export interface Comment {
  id: string
  articleId: string
  author: string
  content: string
  createdAt: string
}

export interface Article {
  id: string
  title: string
  excerpt: string
  content: string
  author: string
  createdAt: string
  comments: Comment[]
}

const articles: Article[] = [
  {
    id: "1",
    title: "The Art of Simplicity in Design",
    excerpt:
      "Less is more. In a world overflowing with visual noise, the most powerful designs are those that strip away the unnecessary and leave only what matters.",
    content: `Less is more. In a world overflowing with visual noise, the most powerful designs are those that strip away the unnecessary and leave only what matters.

The principle of simplicity has guided some of the greatest designers in history. From Dieter Rams' ten principles of good design to the Japanese concept of "Ma" (negative space), the idea that restraint leads to elegance has been proven time and again.

When we remove clutter, we create breathing room. When we limit our palette, each element carries more weight. When we choose our words carefully, every sentence resonates.

Consider the blank page. It is not empty — it is full of possibility. The white space between paragraphs is not wasted — it gives the reader time to think. The silence between notes is not absence — it is music.

In design, as in life, the challenge is not in adding more, but in having the courage to take away. The goal is not minimalism for its own sake, but clarity of purpose. Every element should earn its place.

The next time you sit down to create, ask yourself: what can I remove? What is truly essential? The answer might surprise you.`,
    author: "Elena Voss",
    createdAt: new Date("2026-02-28").toISOString(),
    comments: [
      {
        id: "c1",
        articleId: "1",
        author: "Marcus Chen",
        content:
          "This resonates deeply. I've been trying to apply the same principle to my writing — every word should earn its place on the page.",
        createdAt: new Date("2026-03-01").toISOString(),
      },
      {
        id: "c2",
        articleId: "1",
        author: "Ava Rodriguez",
        content:
          "The comparison to Japanese Ma is perfect. There's so much wisdom in understanding that emptiness is not the absence of content, but a form of content itself.",
        createdAt: new Date("2026-03-01").toISOString(),
      },
    ],
  },
  {
    id: "2",
    title: "On Writing and Solitude",
    excerpt:
      "Every writer knows the peculiar loneliness of the blank page. It is both terrifying and liberating — a space where anything is possible.",
    content: `Every writer knows the peculiar loneliness of the blank page. It is both terrifying and liberating — a space where anything is possible.

Writing is, at its core, an act of solitude. Even in the busiest cafe, the writer retreats into a private world. The noise fades, the crowd disappears, and all that remains is the rhythm of thought becoming word.

But this solitude is not isolation. It is connection — a bridge between one mind and another, separated by time and space but united by language. When you read these words, you are hearing my voice in your head. We are, in this moment, together.

The great paradox of writing is that we must be alone to reach others. We must retreat to advance. We must be silent to speak.

Virginia Woolf understood this when she wrote of the need for "a room of one's own." It was not just about physical space, but about the mental space to think clearly, to feel deeply, to observe honestly.

In our hyperconnected world, solitude is increasingly rare. We fill every silence with noise, every pause with scrolling. But the writer must resist. The writer must protect that quiet inner space where ideas take shape and words find their rhythm.

So here is my advice to anyone who writes, or wants to write: find your silence. Guard it fiercely. The words will come.`,
    author: "James Harlow",
    createdAt: new Date("2026-02-25").toISOString(),
    comments: [
      {
        id: "c3",
        articleId: "2",
        author: "Sophie Blake",
        content:
          "This is beautifully written. The line about hearing your voice in my head gave me chills.",
        createdAt: new Date("2026-02-26").toISOString(),
      },
    ],
  },
  {
    id: "3",
    title: "The Disappearing Art of Slow Reading",
    excerpt:
      "We skim, we scroll, we scan. But when was the last time you truly read something — slowly, carefully, savoring each sentence?",
    content: `We skim, we scroll, we scan. But when was the last time you truly read something — slowly, carefully, savoring each sentence?

The average person now reads at a pace optimized for information extraction, not comprehension. We have trained ourselves to find the key takeaway, the bullet point, the headline — and move on.

But something is lost in this acceleration. When we rush through a text, we miss the texture of the language, the rhythm of the prose, the subtle connections between ideas. We get the facts but miss the meaning.

Slow reading is a form of attention. It is a gift you give to the author and to yourself. When you read slowly, you enter a conversation. You pause. You think. You disagree. You are surprised.

The great books were not written to be skimmed. They were written to be inhabited. To read Proust quickly is to not read Proust at all. To scan a poem is to miss its music.

I am not suggesting we read everything slowly. There is a time for speed, for efficiency, for getting to the point. But there should also be time — protected, intentional time — for the kind of reading that changes you.

Set aside an hour. Choose something worth your attention. Turn off your phone. Read with the same care the author used to write. You might rediscover something you had forgotten: the deep pleasure of a well-crafted sentence.`,
    author: "Nadia Petrova",
    createdAt: new Date("2026-02-20").toISOString(),
    comments: [],
  },
]

let nextId = 4
let nextCommentId = 4

export function getArticles(): Article[] {
  return articles.sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  )
}

export function getArticle(id: string): Article | undefined {
  return articles.find((a) => a.id === id)
}

export function createArticle(data: {
  title: string
  content: string
  author: string
}): Article {
  const excerpt =
    data.content.length > 160
      ? data.content.substring(0, 160).trim() + "..."
      : data.content
  const article: Article = {
    id: String(nextId++),
    title: data.title,
    excerpt,
    content: data.content,
    author: data.author,
    createdAt: new Date().toISOString(),
    comments: [],
  }
  articles.push(article)
  return article
}

export function addComment(
  articleId: string,
  data: { author: string; content: string }
): Comment | null {
  const article = articles.find((a) => a.id === articleId)
  if (!article) return null
  const comment: Comment = {
    id: `c${nextCommentId++}`,
    articleId,
    author: data.author,
    content: data.content,
    createdAt: new Date().toISOString(),
  }
  article.comments.push(comment)
  return comment
}
