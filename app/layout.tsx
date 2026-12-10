import type React from "react"
import type { Metadata } from "next"
import { Geist } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { Providers } from "@/components/Providers"
import StructuredData from "@/components/StructuredData"
import "./globals.css"

const geist = Geist({ subsets: ["latin"] })
const title = "Pravallika Annapareddy | Full-Stack Software Engineer"
const description = "Full-stack software engineer with 4+ years in enterprise SaaS and fintech. Explore Stripe billing, company onboarding, accounting integrations, and Waymark, a React and Go prototype."

export const metadata: Metadata = {
  title: title,
  description,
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
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://pravallika-portfolio-one.vercel.app",
    title: title,
    description,
    siteName: "Pravallika Annapareddy Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: title,
    description,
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
      <body className={`${geist.className} antialiased`}>
        <Providers>
          {children}
        </Providers>
        <Analytics />
      </body>
    </html>
  )
}
