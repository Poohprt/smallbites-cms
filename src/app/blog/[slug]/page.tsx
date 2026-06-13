import { notFound } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { getPost, getPosts } from "@/lib/posts"
import ReactMarkdown from "react-markdown"
import remarkGfm from "remark-gfm"

export function generateStaticParams() {
  return getPosts().map((post) => ({ slug: post.slug }))
}

export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = getPost(slug)
  if (!post) notFound()

  return (
    <>
      <header className="topnav">
        <span className="topnav-logo">SmallBites</span>
        <nav>
          <Link href="/">Home</Link>
          <a href="/#latest">Latest</a>
        </nav>
        <Link href="/admin" className="topnav-cta">Admin</Link>
      </header>

      <main className="blog-post pt-[100px]">
        <article className="mx-auto max-w-(--container) px-7 py-[clamp(48px,6vw,80px)]">
          <Link
            href="/"
            className="mb-10 inline-flex items-center gap-1.5 text-sm"
            style={{ color: "var(--muted-foreground)" }}
          >
            &larr; Back to all posts
          </Link>

          <header className="mb-12">
            <div className="mb-4 flex items-center gap-3 text-[13px]" style={{ color: "var(--muted-foreground)" }}>
              <time>{new Date(post.date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}</time>
              {post.category && (
                <Badge variant="outline" className="text-[11px] uppercase tracking-wide" style={{ color: "#c95a41" }}>
                  {post.category}
                </Badge>
              )}
            </div>
            <h1>{post.title}</h1>
            <p className="mt-3 text-lg leading-relaxed" style={{ color: "var(--muted-foreground)" }}>{post.description}</p>
            {post.tags && post.tags.length > 0 && (
              <div className="mt-5 flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <span key={tag} className="text-sm" style={{ color: "var(--muted-foreground)" }}>#{tag}</span>
                ))}
              </div>
            )}
          </header>

          <div className="prose">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>{post.content}</ReactMarkdown>
          </div>
        </article>
      </main>

      <footer className="pagefoot">
        <div className="mx-auto max-w-(--container) px-7">
          <div className="pagefoot-inner">
            <span>&copy; SmallBites</span>
            <span>
              <Link href="/">Home</Link> <span style={{ opacity: 0.3 }}> | </span>
              <Link href="/admin">Admin</Link>
            </span>
          </div>
        </div>
      </footer>
    </>
  )
}
