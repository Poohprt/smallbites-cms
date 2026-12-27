import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "SmallBites — ความรู้ฉบับย่อยง่าย",
  description: "ความรู้เรื่องอาหาร สุขภาพ และการดูแลระดับน้ำตาลในเลือด เล่าให้เข้าใจง่าย อ้างอิงงานวิจัย เหมาะกับคนไทย",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="th" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;0,800;1,400;1,700&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600&family=DM+Serif+Display:ital@1&family=Noto+Sans+Thai:wght@300;400;500;600&family=Noto+Serif+Thai:wght@700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen">{children}</body>
    </html>
  )
}
