import Link from 'next/link'
import { getPosts, getCategories } from '@/lib/cosmic'
import PostCard from '@/components/PostCard'
import CategoryCard from '@/components/CategoryCard'
import EmptyState from '@/components/EmptyState'

export default async function HomePage() {
  const [posts, categories] = await Promise.all([getPosts(), getCategories()])

  const featuredPost = posts[0]
  const recentPosts = posts.slice(1, 7)

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-brand-50 to-white">
        <div className="mx-auto max-w-6xl px-4 py-20 text-center sm:px-6 sm:py-28">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-brand-600">
            A Creative Portfolio
          </p>
          <h1 className="font-serif text-4xl font-extrabold tracking-tight text-gray-900 sm:text-6xl text-balance">
            Stories, ideas & inspiration
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-gray-600">
            Explore thoughtful writing from our community of authors across a
            range of topics.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Link
              href="/posts"
              className="rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-700"
            >
              Browse all posts
            </Link>
            <Link
              href="/authors"
              className="rounded-full border border-gray-200 bg-white px-6 py-3 text-sm font-semibold text-gray-700 transition-colors hover:bg-gray-50"
            >
              Meet the authors
            </Link>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        {/* Featured */}
        {featuredPost && (
          <section className="mb-16">
            <h2 className="mb-6 font-serif text-2xl font-bold text-gray-900">
              Featured
            </h2>
            <div className="max-w-3xl">
              <PostCard post={featuredPost} />
            </div>
          </section>
        )}

        {/* Recent posts */}
        <section className="mb-16">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="font-serif text-2xl font-bold text-gray-900">
              Latest posts
            </h2>
            <Link
              href="/posts"
              className="text-sm font-semibold text-brand-600 hover:text-brand-700"
            >
              View all →
            </Link>
          </div>
          {recentPosts.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {recentPosts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          ) : posts.length === 0 ? (
            <EmptyState
              emoji="📝"
              title="No posts yet"
              message="Check back soon for fresh content."
            />
          ) : (
            <p className="text-gray-500">No additional posts.</p>
          )}
        </section>

        {/* Categories */}
        {categories.length > 0 && (
          <section>
            <div className="mb-6 flex items-center justify-between">
              <h2 className="font-serif text-2xl font-bold text-gray-900">
                Explore categories
              </h2>
              <Link
                href="/categories"
                className="text-sm font-semibold text-brand-600 hover:text-brand-700"
              >
                View all →
              </Link>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {categories.slice(0, 6).map((category) => (
                <CategoryCard key={category.id} category={category} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}