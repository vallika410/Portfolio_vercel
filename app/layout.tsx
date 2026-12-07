import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { Providers } from "@/components/Providers"
import StructuredData from "@/components/StructuredData"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Pravallika Annapareddy - Full-Stack Software Developer",
  description:
    "Full-Stack Software Developer with 3+ years of experience building scalable SaaS and FinTech applications. Specialized in React, Next.js, TypeScript, Python, Go, AWS, Docker, and Kubernetes.",
  generator: "v0.app",
  keywords: [
    "Pravallika Annapareddy",
    "Full-Stack Developer",
    "Software Engineer",
    "React Developer",
    "Next.js Developer",
    "TypeScript",
    "Python Developer",
    "Go Developer",
    "AWS",
    "Docker",
    "Kubernetes",
    "SaaS Development",
    "FinTech",
    "Microservices",
    "Web Development",
  ],
  authors: [{ name: "Pravallika Annapareddy" }],
  creator: "Pravallika Annapareddy",
  metadataBase: new URL("https://pravallika-portfolio-one.vercel.app"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://pravallika-portfolio-one.vercel.app",
    title: "Pravallika Annapareddy - Full-Stack Software Developer",
    description:
      "Full-Stack Software Developer with 3+ years of experience building scalable SaaS and FinTech applications. Specialized in React, Next.js, TypeScript, Python, Go, AWS, Docker, and Kubernetes.",
    siteName: "Pravallika Annapareddy Portfolio",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Pravallika Annapareddy - Full-Stack Software Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pravallika Annapareddy - Full-Stack Software Developer",
    description:
      "Full-Stack Software Developer specializing in React, Next.js, TypeScript, Python, Go, and cloud deployments.",
    images: ["/twitter-image.png"],
    creator: "@pravallika797",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "your-google-verification-code",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <StructuredData />
      </head>
      <body className={`font-sans antialiased`}>
        <Providers>
          {children}
        </Providers>
        <Analytics />
      </body>
    </html>
  )
}
