import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'AI Policy Reading for Bangladesh | BangladeshAI.org',
  description: 'Free online reading: AI readiness, executive brief and cost-of-delay analysis for Bangladesh. Working drafts; PDF editions are not yet verified.',
  openGraph: {
    title: 'AI Policy Reading for Bangladesh | BangladeshAI.org',
    description: 'Free online reading: AI readiness, executive brief and cost-of-delay analysis for Bangladesh. Working drafts; PDF editions are not yet verified.',
    url: 'https://www.bangladeshai.org/resources',
    siteName: 'BangladeshAI.org',
    images: [{ url: '/opengraph-image', width: 1200, height: 630 }],
  },
  twitter: { card: 'summary_large_image' },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
