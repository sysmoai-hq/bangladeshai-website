import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Why Bangladesh Must Act on AI Now | BangladeshAI.org',
  description: "Every year of delay widens Bangladesh's AI gap. Talent, skills and public services are where waiting costs most.",
  openGraph: {
    title: 'Why Bangladesh Must Act on AI Now | BangladeshAI.org',
    description: "Every year of delay widens Bangladesh's AI gap. Talent, skills and public services are where waiting costs most.",
    url: 'https://www.bangladeshai.org/why-now',
    siteName: 'BangladeshAI.org',
    images: [{ url: '/opengraph-image', width: 1200, height: 630 }],
  },
  twitter: { card: 'summary_large_image' },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
