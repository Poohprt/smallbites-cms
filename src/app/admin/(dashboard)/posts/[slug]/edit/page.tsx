import { getPost, updatePost, getCategories } from "@/lib/posts"
import { PostForm } from "@/components/admin/PostForm"
import { notFound, redirect } from "next/navigation"
import { revalidatePath } from "next/cache"

export default async function EditPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = getPost(slug)
  if (!post) notFound()

  const categories = getCategories()

  async function handleSubmit(data: {
    title: string
    description: string
    content: string
    category: string
    tags: string[]
    published: boolean
  }) {
    "use server"
    const newSlug = data.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")

    if (newSlug !== slug) {
      const { createPost, deletePost } = await import("@/lib/posts")
      createPost(newSlug, data, data.content)
      deletePost(slug)
    } else {
      updatePost(slug, {
        title: data.title,
        description: data.description,
        category: data.category,
        tags: data.tags,
        published: data.published,
      }, data.content)
    }

    revalidatePath("/admin/posts")
    redirect("/admin/posts")
  }

  return (
    <div>
      <h1 className="admin-page-title">Edit Post</h1>
      <div className="max-w-[640px]">
        <PostForm
          categories={categories}
          initialData={{
            title: post.title,
            description: post.description,
            content: post.content,
            category: post.category ?? "",
            tags: (post.tags ?? []).join(", "),
            published: post.published,
          }}
          onSubmit={handleSubmit}
        />
      </div>
    </div>
  )
}
