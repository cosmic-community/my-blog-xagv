import type { Metadata } from 'next'
import { getCategories } from '@/lib/cosmic'
import CategoryCard from '@/components/CategoryCard'
import EmptyState from '@/components/EmptyState'

export const metadata: Metadata = {
  title: 'Categories — My Blog',
  description: 'Browse posts by category.',
}

export default async function CategoriesPage() {
  const categories = await getCategories()

  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <header className="mb-10">
        <h1 className="font-serif text-4xl font-extrabold tracking-tight text-gray-900">
          Categories
        </h1>
        <p className="mt-2 text-gray-600">Browse posts by topic.</p>
      </header>

      {categories.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      ) : (
        <EmptyState emoji="🏷️" title="No categories yet" />
      )}
    </div>
  )
}