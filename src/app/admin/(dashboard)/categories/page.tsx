import { getCategories, addCategory, deleteCategory } from "@/lib/posts"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import { DeleteButton } from "@/components/admin/DeleteButton"

export default function CategoriesPage() {
  const categories = getCategories()

  async function handleAdd(formData: FormData) {
    "use server"
    const name = formData.get("name") as string
    if (name?.trim()) {
      addCategory(name.trim())
    }
    revalidatePath("/admin/categories")
    redirect("/admin/categories")
  }

  async function handleDelete(formData: FormData) {
    "use server"
    const slug = formData.get("slug") as string
    deleteCategory(slug)
    revalidatePath("/admin/categories")
    redirect("/admin/categories")
  }

  return (
    <div>
      <h1 className="admin-page-title">Categories</h1>

      <div className="mb-8 max-w-[400px]">
        <form action={handleAdd} className="flex gap-2">
          <Input name="name" placeholder="New category name" required />
          <Button type="submit">Add</Button>
        </form>
      </div>

      <div className="flex flex-col gap-1.5">
        {categories.map((cat) => (
          <div key={cat.slug} className="flex items-center justify-between rounded-lg border p-4" style={{ borderColor: "var(--border)", background: "var(--card)" }}>
            <span className="text-[15px] font-semibold">{cat.name}</span>
            <form action={handleDelete}>
              <input type="hidden" name="slug" value={cat.slug} />
              <DeleteButton />
            </form>
          </div>
        ))}
      </div>
    </div>
  )
}
