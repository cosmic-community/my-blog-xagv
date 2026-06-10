import type { Metadata } from 'next'
import { getPosts } from '@/lib/cosmic'
import PostCard from '@/components/PostCard'
import EmptyState from '@/components/EmptyState'

export const metadata: Metadata = {
  title: 'All Posts — My Blog',
  description: 'Browse all blog posts.',
}

export default async function PostsPage() {
  const posts = await getPosts()

  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <header className="mb-10">
        <h1 className="font-serif text-4xl font-extrabold tracking-tight text-gray-900">
          All Posts
        </h1>
        <p className="mt-2 text-gray-600">
          {posts.length} {posts.length === 1 ? 'post' : 'posts'} published
        </p>
      </header>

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
          message="Check back soon for fresh content."
        />
      )}
    </div>
  )
}