import Link from "next/link"
import { buttonVariants } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { getPosts, deletePost } from "@/lib/posts"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import { DeleteButton } from "@/components/admin/DeleteButton"
import { cn } from "@/lib/utils"

export default function AdminPostsPage() {
  const posts = getPosts()

  async function handleDelete(formData: FormData) {
    "use server"
    const slug = formData.get("slug") as string
    deletePost(slug)
    revalidatePath("/admin/posts")
    redirect("/admin/posts")
  }

  return (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <h1 className="admin-page-title" style={{ marginBottom: 0 }}>Posts</h1>
        <Link href="/admin/posts/new" className={cn(buttonVariants({ variant: "default" }))}>+ New Post</Link>
      </div>

      <div className="flex flex-col gap-2">
        {posts.length === 0 && (
          <p className="py-10 text-center" style={{ color: "var(--muted-foreground)" }}>No posts yet. Create your first post!</p>
        )}
        {posts.map((post) => (
          <div key={post.slug} className="flex items-center justify-between rounded-lg border p-4 transition-colors" style={{ borderColor: "var(--border)", background: "var(--card)" }}>
            <div>
              <div className="flex items-center gap-2.5">
                <span className="text-[15px] font-semibold">{post.title}</span>
                {!post.published && (
                  <Badge variant="outline" className="text-[11px] uppercase tracking-wide" style={{ color: "#c95a41", borderColor: "rgba(201,90,65,0.25)" }}>Draft</Badge>
                )}
              </div>
              <p className="mt-0.5 text-sm" style={{ color: "var(--muted-foreground)" }}>
                {new Date(post.date).toLocaleDateString()}
                {post.category && <> &middot; {post.category}</>}
              </p>
            </div>
            <div className="flex gap-1.5">
              <Link href={`/admin/posts/${post.slug}/edit`} className={cn(buttonVariants({ variant: "outline", size: "sm" }))}>Edit</Link>
              <form action={handleDelete}>
                <input type="hidden" name="slug" value={post.slug} />
                <DeleteButton />
              </form>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
