import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "Axle Technology — We Build What You Imagine",
  description:
    "Elite IT firm building production-ready web apps, mobile apps, AI systems, and more. 2-month delivery guarantee for any project. Custom pricing — talk to our founder.",
  keywords: ["IT firm", "web development", "mobile apps", "AI systems", "project management", "Axle Technology"],
  authors: [{ name: "Axle Technology" }],
  openGraph: {
    title: "Axle Technology",
    description: "Production-ready in 2 months. We build whatever you imagine.",
    type: "website",
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
