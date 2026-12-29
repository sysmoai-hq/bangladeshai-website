'use client'

import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { useLanguage } from '@/lib/language-context'
import type { Post } from '@/lib/content'
import { renderSafeMarkdown } from '@/lib/safe-markdown.mjs'

type Props = {
  post: Post
  /** Language of the article itself. Set on /bn/ pages; elsewhere the site toggle only changes the font. */
  articleLang?: 'en' | 'bn'
  /** Address of the same article in the other language, when one exists. */
  otherLangHref?: string
}

export default function BlogPostClient({ post, articleLang, otherLangHref }: Props) {
  const { language: siteLanguage } = useLanguage()
  const language = articleLang ?? siteLanguage
  const isBnArticle = articleLang === 'bn'
  const blogHref = isBnArticle ? '/bn/blog/' : '/blog/'

  return (
    <div className="min-h-screen" lang={articleLang}>
      {/* Hero */}
      <section className="bg-primary-navy text-white py-14 px-4">
        <div className="max-w-3xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <Link href={blogHref} className="inline-flex items-center gap-2 text-blue-300 hover:text-white text-sm transition-colors">
              <ArrowLeft size={16} /> {isBnArticle ? 'সব লেখা' : 'Back to Blog'}
            </Link>
            {otherLangHref && (
              <Link href={otherLangHref} className="text-blue-300 hover:text-white text-sm underline" lang={isBnArticle ? 'en' : 'bn'}>
                {isBnArticle ? 'Read in English' : 'বাংলায় পড়ুন'}
              </Link>
            )}
          </div>
          <div className="flex items-center gap-2 mb-4">
            <span className="text-xs font-semibold bg-primary-blue px-3 py-1 rounded-full">{post.category}</span>
            <span className="text-blue-400 text-sm">{post.date}</span>
            <span className="text-blue-400 text-sm">· {post.readTime} {isBnArticle ? 'মিনিটের লেখা' : 'min read'}</span>
          </div>
          <h1 className={`text-3xl md:text-4xl font-extrabold leading-tight ${language === 'bn' ? 'font-bangla' : ''}`}>
            {post.title}
          </h1>
          {post.excerpt && (
            <p className={`text-blue-200 mt-4 text-lg leading-relaxed ${language === 'bn' ? 'font-bangla' : ''}`}>
              {post.excerpt}
            </p>
          )}
          <div className="flex items-center gap-3 mt-6">
            <div className="w-8 h-8 rounded-full bg-bd-green flex items-center justify-center text-white font-bold text-xs">
              EH
            </div>
            <Link href="/about/emon-hossain" className="text-blue-200 hover:text-white text-sm transition-colors">
              {post.author}
            </Link>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="bg-bg-surface py-12 px-4">
        <div className="max-w-3xl mx-auto">
          <div
            className={`prose prose-slate dark:prose-invert max-w-none prose-headings:font-bold prose-headings:text-text-primary prose-p:text-text-secondary prose-p:leading-relaxed prose-a:text-primary-blue ${language === 'bn' ? 'font-bangla' : ''}`}
            dangerouslySetInnerHTML={{ __html: renderSafeMarkdown(post.content) }}
          />

          <div className="mt-12 pt-8 border-t border-border-color">
            <Link href={blogHref} className="inline-flex items-center gap-2 text-primary-blue font-semibold hover:underline">
              <ArrowLeft size={16} /> {isBnArticle ? 'সব লেখা' : 'All Blog Posts'}
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

