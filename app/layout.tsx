import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'),
  title: "Arkie - AI Content Studio",
  description: "Generate viral content for all platforms with AI. Create engaging posts for Instagram, TikTok, LinkedIn, and Meta in seconds.",
  keywords: ["AI content generator", "viral content", "social media automation", "Instagram", "TikTok", "LinkedIn"],
  authors: [{ name: "Arkie Team" }],
  creator: "Arkie",
  publisher: "Arkie",
  robots: "index, follow",
  openGraph: {
    title: "Arkie - AI Content Studio",
    description: "Generate viral content for all platforms with AI",
    url: "/",
    siteName: "Arkie",
    images: [
      {
        url: "/placeholder-logo.png",
        width: 1200,
        height: 630,
        alt: "Arkie AI Content Studio",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Arkie - AI Content Studio",
    description: "Generate viral content for all platforms with AI",
    images: ["/placeholder-logo.png"],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
