import { createPost, getCategories } from "@/lib/posts"
import { PostForm } from "@/components/admin/PostForm"
import { redirect } from "next/navigation"
import { revalidatePath } from "next/cache"

export default function NewPostPage() {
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
    const slug = data.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")

    createPost(slug, {
      title: data.title,
      description: data.description,
      category: data.category,
      tags: data.tags,
      published: data.published,
    }, data.content)

    revalidatePath("/admin/posts")
    redirect("/admin/posts")
  }

  return (
    <div>
      <h1 className="admin-page-title">New Post</h1>
      <div className="max-w-[640px]">
        <PostForm categories={categories} onSubmit={handleSubmit} />
      </div>
    </div>
  )
}
