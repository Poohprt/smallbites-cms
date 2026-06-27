import Link from "next/link"
import { getPublishedPosts } from "@/lib/posts"
import { SubscribeForm } from "@/components/SubscribeForm"

export default function Home() {
  const posts = getPublishedPosts()

  return (
    <>
      <header className="topnav">
        <span className="topnav-logo">SmallBites</span>
        <nav>
          <a href="#latest">Latest</a>
          <a href="#about">About</a>
          <a href="#subscribe">Subscribe</a>
        </nav>
        <a href="#subscribe" className="topnav-cta">Subscribe</a>
      </header>

      <main>
        {/* Hero */}
        <section className="hero">
          <div className="hero-bg-grid" aria-hidden="true" />
          <div className="hero-content">
            <span className="hero-label">Bite-sized food science</span>
            <h1>SmallBites.</h1>
            <p>
              A bite-sized guide to the science behind what you eat — recipes,
              research, and real food wisdom, delivered fresh.
            </p>
            <div className="hero-cta">
              <a href="#subscribe" className="btn-primary">Subscribe for free</a>
              <a href="#latest" className="btn-secondary">Read latest</a>
            </div>
          </div>
        </section>

        {/* Marquee */}
        <div className="marquee-wrap" aria-hidden="true">
          <div className="marquee-track">
            {[0, 1].map((i) => (
              <span key={i}>
                <strong>Recipes</strong>{" "}
                <span style={{ opacity: 0.3 }}>|</span> Nutrition science{" "}
                <span style={{ opacity: 0.3 }}>|</span>{" "}
                <strong>Food chemistry</strong>{" "}
                <span style={{ opacity: 0.3 }}>|</span> Fermentation{" "}
                <span style={{ opacity: 0.3 }}>|</span>{" "}
                <strong>Gut health</strong>{" "}
                <span style={{ opacity: 0.3 }}>|</span> Seasonal ingredients{" "}
                <span style={{ opacity: 0.3 }}>|</span>{" "}
                <strong>Cooking techniques</strong>{" "}
                <span style={{ opacity: 0.3 }}>|</span> Plant-based eating{" "}
                <span style={{ opacity: 0.3 }}>|</span>{" "}
                <strong>Mindful eating</strong>
              </span>
            ))}
          </div>
        </div>

        {/* Latest posts */}
        <section id="latest" className="scroll-mt-20 py-[clamp(64px,10vw,120px)]">
          <div className="mx-auto max-w-(--container) px-7">
            {posts.length === 0 ? (
              <p className="py-16 text-center" style={{ color: "var(--muted-foreground)" }}>
                No posts yet. Create your first post from the{" "}
                <Link href="/admin" style={{ color: "#c95a41" }}>admin panel</Link>.
              </p>
            ) : (
              <div id="postList">
                {posts.map((post) => {
                  const wordCount = post.content.split(/\s+/).length
                  const readMin = Math.max(1, Math.ceil(wordCount / 200))
                  const date = new Date(post.date).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                  })
                  return (
                    <article className="post-row" key={post.slug}>
                      <div className="post-row-meta">
                        {date}
                        <br />
                        {readMin} min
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
                })}
              </div>
            )}
          </div>
        </section>

        {/* About + subscribe */}
        <section
          className="about-section py-[clamp(64px,10vw,120px)]"
          id="about"
        >
          <div className="mx-auto max-w-(--container) px-7 about-grid">
            <div>
              <h2>Where science meets the kitchen.</h2>
              <p className="about-text">
                SmallBites is a newsletter and blog about the food science behind
                everyday cooking — from why onions caramelise to what fermentation
                does for your gut. Each post is a bite-sized deep dive into one
                ingredient, technique, or discovery.
              </p>
              <p className="about-text" style={{ marginTop: 12 }}>
                No fads, no fluff. Just curiosity-driven food writing backed by
                real research.
              </p>
            </div>
            <div className="subscribe-card" id="subscribe">
              <h3>Get SmallBites in your inbox</h3>
              <p>One food-science story, delivered fresh. Free, always.</p>
              <SubscribeForm />
              <p className="subscribe-footnote">No spam. Unsubscribe anytime.</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="pagefoot">
        <div className="mx-auto max-w-(--container) px-7">
          <div className="pagefoot-inner">
            <span>&copy; SmallBites {new Date().getFullYear()}</span>
            <span>
              <a href="#latest">Latest</a>{" "}
              <span style={{ opacity: 0.3 }}>|</span>{" "}
              <a href="#about">About</a>{" "}
              <span style={{ opacity: 0.3 }}>|</span>{" "}
              <Link href="/admin">Admin</Link>
            </span>
          </div>
        </div>
      </footer>
    </>
  )
}
