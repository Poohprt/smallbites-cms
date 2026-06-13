import fs from "fs"
import path from "path"
import matter from "gray-matter"

const postsDir = path.join(process.cwd(), "content", "posts")
const categoriesFile = path.join(process.cwd(), "content", "categories.json")

export interface PostMeta {
  slug: string
  title: string
  description: string
  date: string
  category?: string
  tags?: string[]
  image?: string
  published: boolean
}

export interface Post extends PostMeta {
  content: string
}

export interface Category {
  name: string
  slug: string
}

function ensureDir(dir: string) {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true })
  }
}

export function getPosts(): Post[] {
  ensureDir(postsDir)
  const files = fs.readdirSync(postsDir).filter((f) => f.endsWith(".md"))

  const posts = files.map((file) => {
    const raw = fs.readFileSync(path.join(postsDir, file), "utf-8")
    const { data, content } = matter(raw)
    return {
      slug: file.replace(/\.md$/, ""),
      title: data.title || "Untitled",
      description: data.description || "",
      date: data.date || new Date().toISOString(),
      category: data.category || "",
      tags: data.tags || [],
      image: data.image || "",
      published: data.published !== false,
      content,
    }
  })

  return posts.sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  )
}

export function getPublishedPosts(): Post[] {
  return getPosts().filter((p) => p.published)
}

export function getPost(slug: string): Post | null {
  const filePath = path.join(postsDir, `${slug}.md`)
  if (!fs.existsSync(filePath)) return null

  const raw = fs.readFileSync(filePath, "utf-8")
  const { data, content } = matter(raw)

  return {
    slug,
    title: data.title || "Untitled",
    description: data.description || "",
    date: data.date || new Date().toISOString(),
    category: data.category || "",
    tags: data.tags || [],
    image: data.image || "",
    published: data.published !== false,
    content,
  }
}

export function createPost(
  slug: string,
  data: { title: string; description?: string; category?: string; tags?: string[]; published?: boolean },
  content: string
) {
  ensureDir(postsDir)
  const frontmatter = {
    title: data.title,
    description: data.description || "",
    date: new Date().toISOString(),
    category: data.category || "",
    tags: data.tags || [],
    published: data.published ?? true,
  }
  const fileContent = matter.stringify(content, frontmatter)
  fs.writeFileSync(path.join(postsDir, `${slug}.md`), fileContent, "utf-8")
}

export function updatePost(
  slug: string,
  data: { title?: string; description?: string; category?: string; tags?: string[]; published?: boolean; date?: string },
  content?: string
) {
  const filePath = path.join(postsDir, `${slug}.md`)
  if (!fs.existsSync(filePath)) return

  const raw = fs.readFileSync(filePath, "utf-8")
  const parsed = matter(raw)

  const frontmatter = {
    ...parsed.data,
    ...data,
  }
  const fileContent = matter.stringify(content ?? parsed.content, frontmatter)
  fs.writeFileSync(filePath, fileContent, "utf-8")
}

export function deletePost(slug: string) {
  const filePath = path.join(postsDir, `${slug}.md`)
  if (fs.existsSync(filePath)) {
    fs.unlinkSync(filePath)
  }
}

export function getCategories(): Category[] {
  if (!fs.existsSync(categoriesFile)) {
    const defaults: Category[] = [
      { name: "Technology", slug: "technology" },
      { name: "Design", slug: "design" },
      { name: "Business", slug: "business" },
    ]
    fs.writeFileSync(categoriesFile, JSON.stringify(defaults, null, 2), "utf-8")
    return defaults
  }
  const raw = fs.readFileSync(categoriesFile, "utf-8")
  return JSON.parse(raw)
}

export function addCategory(name: string) {
  const categories = getCategories()
  const slug = name.toLowerCase().replace(/\s+/g, "-")
  if (!categories.find((c) => c.slug === slug)) {
    categories.push({ name, slug })
    fs.writeFileSync(categoriesFile, JSON.stringify(categories, null, 2), "utf-8")
  }
}

export function deleteCategory(slug: string) {
  let categories = getCategories()
  categories = categories.filter((c) => c.slug !== slug)
  fs.writeFileSync(categoriesFile, JSON.stringify(categories, null, 2), "utf-8")
}
