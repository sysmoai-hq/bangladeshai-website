import type { Metadata } from 'next'
import Link from 'next/link'
import { getAllPosts } from '@/lib/content'

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.bangladeshai.org'

export const metadata: Metadata = {
  title: 'বাংলায় গবেষণা খসড়া: বাংলাদেশে AI | BangladeshAI.org',
  description: 'বাংলাদেশের AI প্রস্তুতি, অর্থনীতি ও অন্য দেশের অভিজ্ঞতা নিয়ে গবেষণা খসড়া, বাংলায়। পড়তে অ্যাকাউন্ট লাগে না।',
  alternates: {
    canonical: `${siteUrl}/bn/research/`,
    languages: { en: `${siteUrl}/research/`, bn: `${siteUrl}/bn/research/` },
  },
}

export default function BanglaResearchPage() {
  const papers = getAllPosts('research', 'bn')
  return (
    <div lang="bn" className="max-w-6xl mx-auto px-4 py-16 font-bangla">
      <h1 className="text-4xl font-bold text-text-primary mb-4">বাংলায় গবেষণা খসড়া</h1>
      <p className="text-lg text-text-secondary mb-4">বাংলাদেশে AI নিয়ে আমাদের চলমান গবেষণা। পড়তে অ্যাকাউন্ট লাগে না।</p>
      <aside role="note" className="rounded-lg border border-amber-300 bg-amber-50 text-amber-950 p-4 text-sm leading-relaxed mb-4">
        এগুলো চলমান খসড়া। পিয়ার রিভিউ বা জার্নালে প্রকাশ হয়নি। পূর্বাভাসগুলো প্রস্তাব, মেপে দেখা ফল নয়। এর সঙ্গে কোনো সরকারি বা প্রাতিষ্ঠানিক সংশ্লিষ্টতা নেই।
      </aside>
      <p className="mb-12">
        <Link href="/research/" lang="en" className="text-primary-blue hover:underline">Read in English</Link>
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {papers.map((paper) => (
          <Link
            key={paper.slug}
            href={`/bn/research/${paper.slug}/`}
            className="block bg-bg-surface border border-border-color rounded-xl p-7 hover:shadow-lg hover:border-primary-blue/30 transition-all no-underline group"
          >
            <h2 className="text-xl font-bold text-text-primary mb-2 group-hover:text-primary-blue transition-colors leading-snug">{paper.title}</h2>
            <p className="text-sm text-text-secondary mb-4 leading-relaxed">{paper.excerpt}</p>
            <div className="flex justify-between text-xs text-text-secondary pt-3 border-t border-border-color">
              <span>{paper.date}</span>
              <span>{paper.readTime} মিনিট</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
