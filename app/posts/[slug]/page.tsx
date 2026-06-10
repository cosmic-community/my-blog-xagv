// app/posts/[slug]/page.tsx
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getPost, getMetafieldValue } from '@/lib/cosmic'
import { formatDate, parseTags } from '@/lib/utils'

interface PageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const post = await getPost(slug)

  if (!post) {
    return { title: 'Post Not Found — My Blog' }
  }

  const title = getMetafieldValue(post.metadata?.title) || post.title
  return {
    title: `${title} — My Blog`,
    other: {
      'cosmic-context': JSON.stringify({ object_id: post.id, object_type: 'posts' }),
    },
  }
}

export default async function PostPage({ params }: PageProps) {
  const { slug } = await params
  const post = await getPost(slug)

  if (!post) {
    notFound()
  }

  const title = getMetafieldValue(post.metadata?.title) || post.title
  const content = getMetafieldValue(post.metadata?.content)
  const featuredImage = post.metadata?.featured_image
  const author = post.metadata?.author
  const category = post.metadata?.category
  const tags = parseTags(getMetafieldValue(post.metadata?.tags))

  return (
    <article>
      {/* Hero image */}
      {featuredImage && (
        <div className="relative aspect-[21/9] max-h-[480px] w-full overflow-hidden bg-gray-100">
          <img
            src={`${featuredImage.imgix_url}?w=2000&h=860&fit=crop&auto=format,compress`}
            alt={title}
            width={1000}
            height={430}
            className="h-full w-full object-cover"
          />
        </div>
      )}

      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        {category && (
          <Link
            href={`/categories/${category.slug}`}
            className="mb-4 inline-block rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-brand-700 transition-colors hover:bg-brand-100"
          >
            {getMetafieldValue(category.metadata?.name) || category.title}
          </Link>
        )}

        <h1 className="font-serif text-4xl font-extrabold leading-tight tracking-tight text-gray-900 text-balance sm:text-5xl">
          {title}
        </h1>

        {/* Author + date */}
        <div className="mt-6 flex items-center gap-3 border-b border-gray-100 pb-6">
          {author && (
            <Link href={`/authors/${author.slug}`} className="flex items-center gap-3">
              {author.metadata?.avatar ? (
                <img
                  src={`${author.metadata.avatar.imgix_url}?w=96&h=96&fit=crop&auto=format,compress`}
                  alt={getMetafieldValue(author.metadata?.name) || author.title}
                  width={48}
                  height={48}
                  className="h-12 w-12 rounded-full object-cover"
                />
              ) : (
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-100 text-lg">
                  👤
                </div>
              )}
              <div>
                <p className="text-sm font-semibold text-gray-900">
                  {getMetafieldValue(author.metadata?.name) || author.title}
                </p>
                <p className="text-xs text-gray-400">{formatDate(post.created_at)}</p>
              </div>
            </Link>
          )}
          {!author && (
            <p className="text-sm text-gray-400">{formatDate(post.created_at)}</p>
          )}
        </div>

        {/* Content */}
        {content ? (
          <div
            className="prose prose-lg mt-8 max-w-none prose-headings:font-serif prose-a:text-brand-600"
            dangerouslySetInnerHTML={{ __html: content }}
          />
        ) : (
          <p className="mt-8 text-gray-500">No content available.</p>
        )}

        {/* Tags */}
        {tags.length > 0 && (
          <div className="mt-10 flex flex-wrap gap-2 border-t border-gray-100 pt-6">
            {tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md bg-gray-100 px-3 py-1 text-sm text-gray-600"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}

        <div className="mt-10">
          <Link
            href="/posts"
            className="text-sm font-semibold text-brand-600 hover:text-brand-700"
          >
            ← Back to all posts
          </Link>
        </div>
      </div>
    </article>
  )
}