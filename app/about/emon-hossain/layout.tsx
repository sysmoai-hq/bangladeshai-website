import type { Metadata } from 'next'

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.bangladeshai.org'
const title = 'Emon Hossain, Founder of BangladeshAI.org'
const description = 'Emon Hossain is the founder of BangladeshAI.org, an independent AI policy research site for Bangladesh. Biography, research focus and views.'
const images = [{ url: `${siteUrl}/opengraph-image`, width: 1200, height: 630 }]

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, url: `${siteUrl}/about/emon-hossain/`, siteName: 'BangladeshAI.org', images },
  twitter: { card: 'summary_large_image', title, description, images },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
