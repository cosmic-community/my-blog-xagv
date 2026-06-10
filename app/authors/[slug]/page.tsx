// app/authors/[slug]/page.tsx
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getAuthor, getPostsByAuthor, getMetafieldValue } from '@/lib/cosmic'
import PostCard from '@/components/PostCard'
import EmptyState from '@/components/EmptyState'

interface PageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const author = await getAuthor(slug)

  if (!author) {
    return { title: 'Author Not Found — My Blog' }
  }

  const name = getMetafieldValue(author.metadata?.name) || author.title
  return {
    title: `${name} — My Blog`,
    other: {
      'cosmic-context': JSON.stringify({ object_id: author.id, object_type: 'authors' }),
    },
  }
}

export default async function AuthorPage({ params }: PageProps) {
  const { slug } = await params
  const author = await getAuthor(slug)

  if (!author) {
    notFound()
  }

  const name = getMetafieldValue(author.metadata?.name) || author.title
  const bio = getMetafieldValue(author.metadata?.bio)
  const avatar = author.metadata?.avatar
  const posts = await getPostsByAuthor(author.id)

  return (
    <div>
      <section className="bg-gradient-to-b from-brand-50 to-white">
        <div className="mx-auto flex max-w-4xl flex-col items-center px-4 py-16 text-center sm:px-6">
          {avatar ? (
            <img
              src={`${avatar.imgix_url}?w=240&h=240&fit=crop&auto=format,compress`}
              alt={name}
              width={120}
              height={120}
              className="h-28 w-28 rounded-full object-cover ring-4 ring-white shadow-lg"
            />
          ) : (
            <div className="flex h-28 w-28 items-center justify-center rounded-full bg-brand-100 text-4xl ring-4 ring-white shadow-lg">
              👤
            </div>
          )}
          <h1 className="mt-6 font-serif text-4xl font-extrabold tracking-tight text-gray-900">
            {name}
          </h1>
          {bio && (
            <p className="mt-4 max-w-2xl text-lg text-gray-600">{bio}</p>
          )}
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <h2 className="mb-6 font-serif text-2xl font-bold text-gray-900">
          Posts by {name}
        </h2>
        {posts.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        ) : (
          <EmptyState
            emoji="📝"
            title="No posts yet"
            message={`${name} hasn't published any posts yet.`}
          />
        )}
      </div>
    </div>
  )
}