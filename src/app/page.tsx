import Link from "next/link"
import { getPublishedPosts } from "@/lib/posts"
import { readingMinutes } from "@/lib/utils"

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
          <a href="#latest">บทความ</a>
          <a href="#about">เกี่ยวกับเรา</a>
        </nav>
      </header>

      <main>
        {/* Hero */}
        <section className="hero">
          <div className="hero-bg-grid" aria-hidden="true" />
          <div className="hero-content">
            <h1 lang="en">
              Bite-sized<br />
              <em>Knowledge.</em>
            </h1>
            <p>ความรู้ฉบับย่อยง่าย</p>
            <div className="hero-cta">
              <a href="#latest" className="btn-primary">อ่านบทความ</a>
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
                fontFamily: "'DM Sans', 'Noto Sans Thai', system-ui, sans-serif",
                fontSize: 11,
                fontWeight: 600,
                letterSpacing: "0.11em",
                textTransform: "uppercase",
                color: "rgba(43,31,20,.36)",
              }}>
                บทความล่าสุด
              </span>
            </div>

            {/* Post list */}
            <div id="latest">
              {posts.length === 0 ? (
                <p style={{ padding: "48px 0", color: "rgba(43,31,20,.38)", fontSize: 14 }}>
                  ยังไม่มีบทความ
                </p>
              ) : (
                posts.map((post, i) => {
                  const readMin = readingMinutes(post.content)
                  const issueNum = posts.length - i
                  return (
                    <article className="post-row" key={post.slug}>
                      <div className="post-row-meta">
                        #{issueNum}
                        <div className="read-time">อ่าน {readMin} นาที</div>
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
