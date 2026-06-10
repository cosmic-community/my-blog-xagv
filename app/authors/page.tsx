import type { Metadata } from 'next'
import { getAuthors } from '@/lib/cosmic'
import AuthorCard from '@/components/AuthorCard'
import EmptyState from '@/components/EmptyState'

export const metadata: Metadata = {
  title: 'Authors — My Blog',
  description: 'Meet the writers behind My Blog.',
}

export default async function AuthorsPage() {
  const authors = await getAuthors()

  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <header className="mb-10">
        <h1 className="font-serif text-4xl font-extrabold tracking-tight text-gray-900">
          Authors
        </h1>
        <p className="mt-2 text-gray-600">Meet the writers behind My Blog.</p>
      </header>

      {authors.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {authors.map((author) => (
            <AuthorCard key={author.id} author={author} />
          ))}
        </div>
      ) : (
        <EmptyState emoji="👤" title="No authors yet" />
      )}
    </div>
  )
}