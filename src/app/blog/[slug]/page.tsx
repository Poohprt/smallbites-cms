import { notFound } from "next/navigation"
import Link from "next/link"
import { getPost, getPublishedPosts } from "@/lib/posts"
import ReactMarkdown from "react-markdown"
import remarkGfm from "remark-gfm"

export function generateStaticParams() {
  return getPublishedPosts().map((post) => ({ slug: post.slug }))
}

export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = getPost(slug)
  if (!post || !post.published) notFound()

  return (
    <>
      <header className="topnav">
        <span className="topnav-logo">SmallBites<em>.</em></span>
        <nav>
          <Link href="/">หน้าแรก</Link>
          <Link href="/#latest">บทความ</Link>
        </nav>
        <Link href="/admin" className="topnav-cta">Admin</Link>
      </header>

      <main className="blog-post">
        <article>
          <header className="article-head">
            <div className="hero-bg-grid" aria-hidden="true" />
            <div className="article-col">
              <Link href="/" className="article-back">
                &larr; กลับไปบทความทั้งหมด
              </Link>
              {post.category && <span className="article-tag">{post.category}</span>}
              <h1>{post.title}</h1>
              <p className="mt-3 text-lg leading-relaxed" style={{ color: "var(--muted-foreground)" }}>{post.description}</p>
              {post.tags && post.tags.length > 0 && (
                <div className="mt-5 flex flex-wrap gap-2 md:justify-center">
                  {post.tags.map((tag) => (
                    <span key={tag} className="text-sm" style={{ color: "var(--muted-foreground)" }}>#{tag}</span>
                  ))}
                </div>
              )}
            </div>
          </header>

          <div className="article-col prose">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>{post.content}</ReactMarkdown>
          </div>
        </article>
      </main>

      <footer className="pagefoot">
        <div className="mx-auto max-w-(--container) px-7">
          <div className="pagefoot-inner">
            <span>&copy; SmallBites</span>
            <span>
              <Link href="/">หน้าแรก</Link> <span style={{ opacity: 0.3 }}> | </span>
              <Link href="/admin">Admin</Link>
            </span>
          </div>
        </div>
      </footer>
    </>
  )
}
