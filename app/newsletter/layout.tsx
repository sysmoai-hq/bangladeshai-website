import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Bangladesh AI Briefing — Planned Newsletter',
  description: 'A planned free briefing on AI policy and technology in Bangladesh, in English and Bangla. Not yet publishing, and enrolment is not open.',
  openGraph: {
    title: 'Bangladesh AI Briefing — Planned Newsletter',
    description: 'A planned free briefing on AI policy and technology in Bangladesh, in English and Bangla. Not yet publishing, and enrolment is not open.',
    url: 'https://www.bangladeshai.org/newsletter',
    siteName: 'BangladeshAI.org',
    images: [{ url: '/opengraph-image', width: 1200, height: 630 }],
  },
  twitter: { card: 'summary_large_image' },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
