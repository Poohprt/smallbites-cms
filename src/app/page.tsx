import Link from "next/link"
import { getPublishedPosts } from "@/lib/posts"

export default function Home() {
  const posts = getPublishedPosts()

  return (
    <>
      {/* Nav */}
      <header className="topnav">
        <span className="topnav-logo">
          SmallBites<em>.</em>
        </span>
        <nav>
          <a href="#latest">Posts</a>
          <a href="#about">About</a>
        </nav>
      </header>

      <main>
        {/* Hero */}
        <section className="hero">
          <div className="hero-bg-grid" aria-hidden="true" />
          <div className="hero-content">
            <h1>
              Bite-sized<br />
              <em>food science.</em>
            </h1>
            <p>
              Clear, evidence-backed writing on functional food, gut health, and
              the science behind what we eat.
            </p>
            <div className="hero-cta">
              <a href="#latest" className="btn-primary">Read the posts</a>
            </div>
          </div>
        </section>

        {/* Posts */}
        <div style={{ background: "#f4ede0", padding: "0 clamp(20px,4vw,56px)" }}>
          <div style={{ maxWidth: 1120, margin: "0 auto" }}>

            {/* Section header */}
            <div style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "baseline",
              padding: "52px 0 8px",
              borderTop: "1px solid rgba(43,31,20,.1)",
            }}>
              <span style={{
                fontFamily: "'DM Sans', system-ui, sans-serif",
                fontSize: 11,
                fontWeight: 600,
                letterSpacing: "0.11em",
                textTransform: "uppercase",
                color: "rgba(43,31,20,.36)",
              }}>
                Latest Issues
              </span>
            </div>

            {/* Post list */}
            <div id="latest">
              {posts.length === 0 ? (
                <p style={{ padding: "48px 0", color: "rgba(43,31,20,.38)", fontSize: 14 }}>
                  No posts yet.
                </p>
              ) : (
                posts.map((post, i) => {
                  const wordCount = post.content.split(/\s+/).length
                  const readMin = Math.max(1, Math.ceil(wordCount / 200))
                  const issueNum = posts.length - i
                  return (
                    <article className="post-row" key={post.slug}>
                      <div className="post-row-meta">
                        #{issueNum}
                        <div className="read-time">{readMin} min read</div>
                      </div>
                      <div className="post-row-body">
                        <h2>
                          <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                        </h2>
                        {post.description && (
                          <p className="post-row-excerpt">{post.description}</p>
                        )}
                        {post.category && (
                          <span className="post-row-tag">{post.category}</span>
                        )}
                      </div>
                    </article>
                  )
                })
              )}
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="pagefoot">
        <div className="pagefoot-inner">
          <span className="pagefoot-logo">SmallBites<em>.</em></span>
          <span>© SmallBites</span>
        </div>
      </footer>
    </>
  )
}
