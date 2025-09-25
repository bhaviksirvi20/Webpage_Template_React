import type React from "react"
import { GeistSans } from "geist/font/sans"
import "./globals.css"

export const metadata = {
  title: "Gaming Hub",
  description: "Your ultimate destination for gaming news, reviews, and more.",
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${GeistSans.variable} antialiased`}>
      <body>{children}</body>
    </html>
  )
}
