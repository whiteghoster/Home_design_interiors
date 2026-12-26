import type { Metadata } from 'next'
import { FEATURED_BLOGS } from '@/lib/featured-blogs-data'
import { SITE_URL } from '@/lib/site-url'

export const metadata: Metadata = {
  title: 'Interior Design Blog & Home Decor Ideas | Livora Interiors',
  description:
    'Explore interior design inspiration, home decor ideas, flooring and tile guides, colour combinations, and practical tips for your home.',
  alternates: { canonical: '/blog' },
  openGraph: {
    title: 'Interior Design Blog & Home Decor Ideas | Livora Interiors',
    description:
      'Explore interior design inspiration, home decor ideas, flooring and tile guides, colour combinations, and practical tips for your home.',
    url: '/blog',
    siteName: 'Livora Interiors',
    type: 'website',
  },
}

const blogPosts = [FEATURED_BLOGS.left, ...FEATURED_BLOGS.center, ...FEATURED_BLOGS.right]

export default function BlogPage() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: 'Livora Interiors Blog',
    description: 'Interior design inspiration and practical home decor ideas.',
    url: `${SITE_URL}/blog`,
    blogPost: blogPosts.map((post) => ({
      '@type': 'BlogPosting',
      headline: post.title,
      description: post.desc,
      url: `${SITE_URL}${post.titleHref}`,
      articleSection: post.category,
    })),
  }

  return (
    <main className="blog-page">
      <div className="main-container">
        <header className="blog-page__header">
          <a href="/" aria-label="Livora Interiors home">Livora Interiors</a>
          <p className="blog-page__eyebrow">Ideas for a more thoughtful home</p>
          <h1>Interior Design &amp; Home Decor Blog</h1>
          <p className="blog-page__intro">
            Find inspiration for every room, from choosing flooring and wall colours to planning
            kitchens, bathrooms, and the details that make a space feel personal.
          </p>
        </header>

        <section className="blog-page__grid" aria-label="Latest interior design articles">
          {blogPosts.map((post) => (
            <article className="blog-page__card" key={post.titleHref}>
              <span className="blog-page__category">{post.category}</span>
              <h2>
                <a href={`${SITE_URL}${post.titleHref}`}>{post.title}</a>
              </h2>
              {post.desc && <p>{post.desc}</p>}
              {post.date && <time>{post.date}</time>}
            </article>
          ))}
        </section>
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
    </main>
  )
}
