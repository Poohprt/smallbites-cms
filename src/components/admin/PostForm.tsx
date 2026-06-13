"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export function PostForm({
  initialData,
  categories,
  onSubmit,
}: {
  initialData?: {
    title: string
    description: string
    content: string
    category: string
    tags: string
    published: boolean
  }
  categories: { name: string; slug: string }[]
  onSubmit: (data: {
    title: string
    description: string
    content: string
    category: string
    tags: string[]
    published: boolean
  }) => Promise<void>
}) {
  const router = useRouter()
  const [saving, setSaving] = useState(false)
  const [title, setTitle] = useState(initialData?.title ?? "")
  const [description, setDescription] = useState(initialData?.description ?? "")
  const [content, setContent] = useState(initialData?.content ?? "")
  const [category, setCategory] = useState(initialData?.category ?? "")
  const [tags, setTags] = useState(initialData?.tags ?? "")
  const [published, setPublished] = useState(initialData?.published ?? true)
  const selectedCategory = categories.find((c) => c.slug === category) ? category : ""

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSaving(true)
    await onSubmit({
      title,
      description,
      content,
      category,
      tags: tags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      published,
    })
    setSaving(false)
    router.push("/admin/posts")
    router.refresh()
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      <div className="space-y-2">
        <Label htmlFor="title">Title</Label>
        <Input id="title" value={title} onChange={(e) => setTitle(e.target.value)} required />
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Description</Label>
        <Input id="description" value={description} onChange={(e) => setDescription(e.target.value)} />
      </div>

      <div className="space-y-2">
        <Label htmlFor="category">Category</Label>
        <Select value={selectedCategory || null} onValueChange={(value) => setCategory(value ?? "")}>
          <SelectTrigger>
            <SelectValue placeholder="No category" />
          </SelectTrigger>
          <SelectContent>
            {categories.map((c) => (
              <SelectItem key={c.slug} value={c.slug}>{c.name}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="tags">Tags (comma-separated)</Label>
        <Input id="tags" value={tags} onChange={(e) => setTags(e.target.value)} />
      </div>

      <div className="flex items-center gap-2">
        <Checkbox id="published" checked={published} onCheckedChange={(v) => setPublished(v === true)} />
        <Label htmlFor="published" className="mb-0">Published</Label>
      </div>

      <div className="space-y-2">
        <Label htmlFor="content">Content (Markdown)</Label>
        <Textarea id="content" value={content} onChange={(e) => setContent(e.target.value)} rows={20} className="min-h-[400px] font-mono leading-relaxed" />
      </div>

      <div className="flex gap-2">
        <Button type="submit" disabled={saving}>{saving ? "Saving..." : "Save Post"}</Button>
        <Button type="button" variant="outline" onClick={() => router.back()}>Cancel</Button>
      </div>
    </form>
  )
}
