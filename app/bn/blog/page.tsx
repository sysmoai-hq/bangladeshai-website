import type { Metadata } from 'next'
import Link from 'next/link'
import { getAllPosts } from '@/lib/content'

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.bangladeshai.org'

export const metadata: Metadata = {
  title: 'বাংলায় AI: সহজ ভাষায় লেখা ও বিশ্লেষণ | BangladeshAI.org',
  description: 'AI কী, কীভাবে কাজে লাগে এবং বাংলাদেশের জন্য এর মানে কী, সহজ বাংলায়। বিনামূল্যে পড়ুন।',
  alternates: {
    canonical: `${siteUrl}/bn/blog/`,
    languages: { en: `${siteUrl}/blog/`, bn: `${siteUrl}/bn/blog/` },
  },
}

export default function BanglaBlogPage() {
  const posts = getAllPosts('blog', 'bn')
  return (
    <div lang="bn" className="max-w-6xl mx-auto px-4 py-16 font-bangla">
      <h1 className="text-4xl font-bold text-text-primary mb-4">বাংলায় AI</h1>
      <p className="text-lg text-text-secondary mb-4">সহজ বাংলায় AI নিয়ে লেখা ও বিশ্লেষণ। পড়তে অ্যাকাউন্ট লাগে না।</p>
      <p className="mb-12">
        <Link href="/blog/" lang="en" className="text-primary-blue hover:underline">Read in English</Link>
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {posts.map((post) => (
          <Link
            key={post.slug}
            href={`/bn/blog/${post.slug}/`}
            className="block bg-bg-surface border border-border-color rounded-xl p-6 hover:shadow-lg hover:border-primary-blue/30 transition-all no-underline group"
          >
            <h2 className="text-base font-bold text-text-primary mb-2 group-hover:text-primary-blue transition-colors leading-snug">{post.title}</h2>
            <p className="text-sm text-text-secondary mb-4 leading-relaxed">{post.excerpt}</p>
            <div className="flex justify-between text-xs text-text-secondary pt-3 border-t border-border-color">
              <span>{post.date}</span>
              <span>{post.readTime} মিনিট</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
