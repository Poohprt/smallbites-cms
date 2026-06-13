import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "SmallBites",
  description: "A simple headless CMS built with Next.js",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen">{children}</body>
    </html>
  )
}
