import Link from "next/link"
import { buttonVariants } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { getPublishedPosts, getCategories } from "@/lib/posts"
import { cn } from "@/lib/utils"

export default function Home() {
  const posts = getPublishedPosts()
  const categories = getCategories()

  return (
    <>
      <header className="topnav">
        <span className="topnav-logo">SmallBites</span>
        <nav>
          <a href="#latest">Latest</a>
          <a href="#about">About</a>
        </nav>
      </header>

      <main>
        <section className="hero">
          <div className="hero-bg-grid" aria-hidden="true" />
          <div className="hero-content">
            <span className="hero-label">Bite-sized food science</span>
            <h1>SmallBites.</h1>
            <div className="hero-cta">
              <a href="#latest" className={cn(buttonVariants({ variant: "outline" }))}>Read latest</a>
            </div>
          </div>
        </section>



        <section id="latest" className="scroll-mt-20 py-[clamp(64px,10vw,120px)]">
          <div className="mx-auto max-w-(--container) px-7">
            <div id="postList">
              {posts.length === 0 && (
                <p className="py-16 text-center" style={{ color: "var(--muted-foreground)" }}>
                  No posts yet. Create your first post from the admin panel.
                </p>
              )}
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {posts.map((post) => (
                  <Link key={post.slug} href={`/blog/${post.slug}`} className="group block">
                    <Card className="h-full transition-all duration-200 hover:-translate-y-1 hover:shadow-md">
                      <CardContent className="flex h-full flex-col p-6">
                        <h3 className="mb-2 text-base font-semibold leading-snug tracking-tight group-hover:text-[#c95a41] transition-colors">
                          {post.title}
                        </h3>
                        {post.category && (
                          <Badge variant="outline" className="mb-3 mt-1 w-fit text-[10px] uppercase tracking-wide" style={{ color: "#c95a41" }}>
                            {post.category}
                          </Badge>
                        )}
                        <p className="text-sm leading-relaxed line-clamp-3 flex-1" style={{ color: "var(--muted-foreground)" }}>
                          {post.description}
                        </p>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="about-section py-[clamp(64px,10vw,120px)] scroll-mt-20">
          <div className="mx-auto max-w-(--container) px-7">
            <div className="about-grid">
              <div>
                <h2>Where content meets simplicity.</h2>
                <p className="about-text">This CMS is built on the idea that managing content shouldn't require a database. Posts live as Markdown files, are parsed at build time, and served as a fast static site with Next.js.</p>
                <p className="about-text" style={{ marginTop: 12 }}>No complex setup. Just write, publish, and go.</p>
              </div>
              <div>
                <Card className="border-(--border) rounded-[20px]" style={{ background: "rgba(201, 90, 65, 0.08)" }}>
                  <CardContent className="p-10">
                    <h3 className="mb-2 text-[22px] font-bold tracking-tight">{posts.length} posts published</h3>
                    <p className="mb-6 text-sm leading-relaxed" style={{ color: "var(--muted-foreground)" }}>{categories.length} categories organized. Start writing today.</p>
                    <Link href="/admin" className={cn(buttonVariants({ variant: "default" }))}>Go to dashboard</Link>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="pagefoot">
        <div className="mx-auto max-w-(--container) px-7">
          <div className="pagefoot-inner">
            <span>&copy; SmallBites</span>
          </div>
        </div>
      </footer>
    </>
  )
}
