import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'AI Policy FAQ — Bangladesh | BangladeshAI.org',
  description: "12 common questions about AI and BangladeshAI.org answered. What is Bangladesh's AI readiness score? Can AI work in Bangla? Is this government?",
  openGraph: {
    title: 'AI Policy FAQ — Bangladesh | BangladeshAI.org',
    description: "12 common questions about AI and BangladeshAI.org answered. What is Bangladesh's AI readiness score? Can AI work in Bangla? Is this government?",
    url: 'https://www.bangladeshai.org/faq',
    siteName: 'BangladeshAI.org',
    images: [{ url: '/opengraph-image', width: 1200, height: 630 }],
  },
  twitter: { card: 'summary_large_image' },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
