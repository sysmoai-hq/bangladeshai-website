import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getAllPosts, getPostBySlug } from '@/lib/content'
import BlogPostClient from '@/app/blog/[slug]/BlogPostClient'

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.bangladeshai.org'

export const dynamicParams = false

export function generateStaticParams() {
  return getAllPosts('blog', 'bn').map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const post = getPostBySlug('blog', slug, 'bn')
  if (!post) return { title: 'লেখাটি পাওয়া যায়নি | BangladeshAI.org' }

  const url = `${siteUrl}/bn/blog/${slug}/`
  const hasEnglish = Boolean(getPostBySlug('blog', slug, 'en'))

  return {
    title: `${post.title} | BangladeshAI.org`,
    description: post.excerpt,
    alternates: {
      canonical: url,
      ...(hasEnglish && { languages: { en: `${siteUrl}/blog/${slug}/`, bn: url } }),
    },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: 'article',
      url,
      locale: 'bn_BD',
      publishedTime: post.date,
      images: [{ url: `${siteUrl}/opengraph-image`, width: 1200, height: 630 }],
    },
  }
}

export default async function BanglaBlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = getPostBySlug('blog', slug, 'bn')
  if (!post) notFound()

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    dateModified: post.date,
    author: { '@type': 'Person', name: 'Emon Hossain', url: `${siteUrl}/about/emon-hossain/` },
    publisher: { '@type': 'Organization', name: 'BangladeshAI.org', url: siteUrl },
    url: `${siteUrl}/bn/blog/${slug}/`,
    articleSection: post.category,
    inLanguage: 'bn-BD',
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <BlogPostClient
        post={post}
        articleLang="bn"
        otherLangHref={getPostBySlug('blog', slug, 'en') ? `/blog/${slug}/` : undefined}
      />
    </>
  )
}
