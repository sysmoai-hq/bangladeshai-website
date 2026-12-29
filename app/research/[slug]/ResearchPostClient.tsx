'use client'

import Link from 'next/link'
import { ArrowLeft, Download } from 'lucide-react'
import { useLanguage } from '@/lib/language-context'
import type { Post } from '@/lib/content'
import { renderSafeMarkdown } from '@/lib/safe-markdown.mjs'

type Props = {
  post: Post
  /** Language of the paper itself. Set on /bn/ pages; elsewhere the site toggle only changes the font. */
  articleLang?: 'en' | 'bn'
  /** Address of the same paper in the other language, when one exists. */
  otherLangHref?: string
}

const BN_CATEGORY: Record<string, string> = {
  readiness: 'প্রস্তুতি',
  economics: 'অর্থনীতি',
  global: 'বৈশ্বিক',
}

export default function ResearchPostClient({ post, articleLang, otherLangHref }: Props) {
  const { language: siteLanguage } = useLanguage()
  const language = articleLang ?? siteLanguage
  const isBnPaper = articleLang === 'bn'
  const researchHref = isBnPaper ? '/bn/research/' : '/research/'

  return (
    <div className="min-h-screen" lang={articleLang}>
      <section className="bg-primary-navy text-white py-14 px-4">
        <div className="max-w-3xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <Link href={researchHref} className="inline-flex items-center gap-2 text-blue-300 hover:text-white text-sm transition-colors">
              <ArrowLeft size={16} /> {isBnPaper ? 'সব গবেষণা' : 'Back to Research'}
            </Link>
            {otherLangHref && (
              <Link href={otherLangHref} className="text-blue-300 hover:text-white text-sm underline" lang={isBnPaper ? 'en' : 'bn'}>
                {isBnPaper ? 'Read in English' : 'বাংলায় পড়ুন'}
              </Link>
            )}
          </div>
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <span className="text-xs font-semibold bg-bd-green px-3 py-1 rounded-full">{isBnPaper ? BN_CATEGORY[post.category] ?? post.category : post.category}</span>
            <span className="text-blue-400 text-sm">{post.date}</span>
            <span className="text-blue-400 text-sm">· {post.readTime} {isBnPaper ? 'মিনিটের লেখা' : 'min read'}</span>
          </div>
          <h1 className={`text-3xl md:text-4xl font-extrabold leading-tight ${language === 'bn' ? 'font-bangla' : ''}`}>
            {post.title}
          </h1>
          {post.excerpt && (
            <p className={`text-blue-200 mt-4 text-lg leading-relaxed ${language === 'bn' ? 'font-bangla' : ''}`}>
              {post.excerpt}
            </p>
          )}
          <p role="note" className="mt-5 rounded-lg border border-amber-400/40 bg-amber-900/20 px-4 py-3 text-sm text-amber-100">
            {isBnPaper
              ? 'এটি চলমান গবেষণা খসড়া। এর উৎস ও দাবি স্বাধীনভাবে যাচাই করা দরকার। এই পাতা পিয়ার রিভিউ, DOI বা জার্নালে প্রকাশের প্রমাণ নয়।'
              : 'Working research draft. Sources and claims require independent validation; this page is not evidence of peer review, DOI or journal publication.'}
          </p>
          <div className="flex items-center gap-4 mt-6">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-bd-green flex items-center justify-center text-white font-bold text-xs">
                EH
              </div>
              <Link href="/about/emon-hossain" className="text-blue-200 hover:text-white text-sm transition-colors">
                {post.author}
              </Link>
            </div>
            <button
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 text-sm text-blue-300 hover:text-white transition-colors"
            >
              <Download size={14} /> {language === 'bn' ? 'প্রিন্ট / PDF হিসেবে সংরক্ষণ' : 'Print / Save as PDF'}
            </button>
          </div>
        </div>
      </section>

      <section className="bg-bg-surface py-12 px-4">
        <div className="max-w-3xl mx-auto">
          <div
            className={`prose prose-slate dark:prose-invert max-w-none prose-headings:font-bold prose-headings:text-text-primary prose-p:text-text-secondary prose-p:leading-relaxed prose-a:text-primary-blue ${language === 'bn' ? 'font-bangla' : ''}`}
            dangerouslySetInnerHTML={{ __html: renderSafeMarkdown(post.content) }}
          />

          <div className="mt-12 pt-8 border-t border-border-color flex flex-wrap gap-4">
            <Link href={researchHref} className="inline-flex items-center gap-2 text-primary-blue font-semibold hover:underline">
              <ArrowLeft size={16} /> {isBnPaper ? 'সব গবেষণা' : 'All Research'}
            </Link>
            <Link href="/contact" className="text-text-secondary hover:text-text-primary transition-colors text-sm">
              {isBnPaper ? 'লেখাটি উদ্ধৃত করতে যোগাযোগ করুন →' : 'Cite this paper →'}
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

