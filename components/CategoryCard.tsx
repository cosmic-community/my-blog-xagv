import Link from 'next/link'
import type { Category } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

interface CategoryCardProps {
  category: Category
}

export default function CategoryCard({ category }: CategoryCardProps) {
  const name = getMetafieldValue(category.metadata?.name) || category.title
  const description = getMetafieldValue(category.metadata?.description)

  return (
    <Link
      href={`/categories/${category.slug}`}
      className="group block overflow-hidden rounded-2xl border border-gray-100 bg-gradient-to-br from-brand-50 to-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
    >
      <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-brand-100 text-xl">
        🏷️
      </div>
      <h3 className="font-serif text-xl font-bold text-gray-900 transition-colors group-hover:text-brand-600">
        {name}
      </h3>
      {description && (
        <p className="mt-2 line-clamp-2 text-sm text-gray-500">{description}</p>
      )}
    </Link>
  )
}