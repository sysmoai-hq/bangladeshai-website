import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getAllPosts, getPostBySlug } from '@/lib/content'
import ResearchPostClient from '@/app/research/[slug]/ResearchPostClient'

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.bangladeshai.org'

export const dynamicParams = false

export function generateStaticParams() {
  return getAllPosts('research', 'bn').map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const post = getPostBySlug('research', slug, 'bn')
  if (!post) return { title: 'গবেষণা খসড়াটি পাওয়া যায়নি | BangladeshAI.org' }

  const url = `${siteUrl}/bn/research/${slug}/`
  const hasEnglish = Boolean(getPostBySlug('research', slug, 'en'))

  return {
    title: `${post.title} | BangladeshAI.org`,
    description: post.excerpt,
    alternates: {
      canonical: url,
      ...(hasEnglish && { languages: { en: `${siteUrl}/research/${slug}/`, bn: url } }),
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

export default async function BanglaResearchPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = getPostBySlug('research', slug, 'bn')
  if (!post) notFound()

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    headline: post.title,
    description: post.excerpt,
    dateCreated: post.date,
    creativeWorkStatus: 'Working draft: not peer reviewed or verified as journal published',
    author: { '@type': 'Person', name: 'Emon Hossain', url: `${siteUrl}/about/emon-hossain/` },
    publisher: { '@type': 'Organization', name: 'BangladeshAI.org', url: siteUrl },
    url: `${siteUrl}/bn/research/${slug}/`,
    inLanguage: 'bn-BD',
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ResearchPostClient
        post={post}
        articleLang="bn"
        otherLangHref={getPostBySlug('research', slug, 'en') ? `/research/${slug}/` : undefined}
      />
    </>
  )
}
