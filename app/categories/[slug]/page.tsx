// app/categories/[slug]/page.tsx
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getCategory, getPostsByCategory, getMetafieldValue } from '@/lib/cosmic'
import PostCard from '@/components/PostCard'
import EmptyState from '@/components/EmptyState'

interface PageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const category = await getCategory(slug)

  if (!category) {
    return { title: 'Category Not Found — My Blog' }
  }

  const name = getMetafieldValue(category.metadata?.name) || category.title
  return {
    title: `${name} — My Blog`,
    other: {
      'cosmic-context': JSON.stringify({ object_id: category.id, object_type: 'categories' }),
    },
  }
}

export default async function CategoryPage({ params }: PageProps) {
  const { slug } = await params
  const category = await getCategory(slug)

  if (!category) {
    notFound()
  }

  const name = getMetafieldValue(category.metadata?.name) || category.title
  const description = getMetafieldValue(category.metadata?.description)
  const posts = await getPostsByCategory(category.id)

  return (
    <div>
      <section className="bg-gradient-to-b from-brand-50 to-white">
        <div className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-6">
          <div className="mx-auto mb-4 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-brand-100 text-2xl">
            🏷️
          </div>
          <h1 className="font-serif text-4xl font-extrabold tracking-tight text-gray-900">
            {name}
          </h1>
          {description && (
            <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-600">{description}</p>
          )}
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <h2 className="mb-6 font-serif text-2xl font-bold text-gray-900">
          Posts in {name}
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
            message={`No posts in ${name} yet.`}
          />
        )}
      </div>
    </div>
  )
}