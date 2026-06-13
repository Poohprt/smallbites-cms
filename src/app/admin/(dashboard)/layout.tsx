import Link from "next/link"
import { Sidebar } from "@/components/admin/Sidebar"

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex">
      <Sidebar />
      <main className="admin-content">{children}</main>
    </div>
  )
}
