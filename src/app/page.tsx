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
      </header>

      <main>
        <section className="hero" style={{ backgroundImage: "url(/Hero.jpg)", backgroundSize: "cover", backgroundPosition: "center" }}>
          <div className="hero-overlay" aria-hidden="true" />
          <div className="hero-content">
            <span className="hero-label">Bite-sized food science</span>
            <h1>SmallBites.</h1>
            <div className="hero-cta">
              <a href="#latest" className={cn(buttonVariants({ variant: "outline" }), "hero-btn")}>Read latest</a>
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
                    <Card className="h-full overflow-hidden transition-all duration-200 hover:-translate-y-1 hover:shadow-md">
                      <div className="aspect-[16/9] overflow-hidden bg-muted flex items-center justify-center">
                        {post.image ? (
                          <img src={post.image} alt="" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" />
                        ) : (
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-muted-foreground/40" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909M3.75 21h16.5A2.25 2.25 0 0 0 22.5 18.75V5.25A2.25 2.25 0 0 0 20.25 3H3.75A2.25 2.25 0 0 0 1.5 5.25v13.5A2.25 2.25 0 0 0 3.75 21Z" />
                          </svg>
                        )}
                      </div>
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
