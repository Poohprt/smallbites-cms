import { getPosts, getCategories } from "@/lib/posts"
import { Card, CardContent } from "@/components/ui/card"

export default function AdminDashboard() {
  const posts = getPosts()
  const categories = getCategories()
  const published = posts.filter((p) => p.published).length
  const drafts = posts.length - published

  return (
    <div>
      <h1 className="admin-page-title">Dashboard</h1>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardContent className="p-6">
            <p className="text-[13px] font-semibold uppercase tracking-wide" style={{ color: "var(--muted-foreground)" }}>Total Posts</p>
            <p className="mt-1 text-[32px] font-bold tracking-tight">{posts.length}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <p className="text-[13px] font-semibold uppercase tracking-wide" style={{ color: "var(--muted-foreground)" }}>Published</p>
            <p className="mt-1 text-[32px] font-bold tracking-tight" style={{ color: "#27ae60" }}>{published}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <p className="text-[13px] font-semibold uppercase tracking-wide" style={{ color: "var(--muted-foreground)" }}>Drafts</p>
            <p className="mt-1 text-[32px] font-bold tracking-tight" style={{ color: "#c95a41" }}>{drafts}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <p className="text-[13px] font-semibold uppercase tracking-wide" style={{ color: "var(--muted-foreground)" }}>Categories</p>
            <p className="mt-1 text-[32px] font-bold tracking-tight">{categories.length}</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
