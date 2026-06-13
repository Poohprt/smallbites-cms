import Link from "next/link"
import { Button } from "@/components/ui/button"
import { signOut } from "@/lib/auth"

export function Sidebar() {
  return (
    <aside className="admin-sidebar">
      <div className="admin-sidebar-header">
        <Link href="/admin">SmallBites</Link>
      </div>
      <nav>
        <Link href="/admin">Dashboard</Link>
        <Link href="/admin/posts">Posts</Link>
        <Link href="/admin/categories">Categories</Link>
        <Link href="/" target="_blank">View site</Link>
      </nav>
      <div className="admin-sidebar-footer">
        <form
          action={async () => {
            "use server"
            await signOut({ redirectTo: "/admin/login" })
          }}
        >
          <button type="submit">Sign out</button>
        </form>
      </div>
    </aside>
  )
}
