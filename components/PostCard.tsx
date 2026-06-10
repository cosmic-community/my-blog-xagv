import Link from 'next/link'
import type { Post } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'
import { formatDate, parseTags } from '@/lib/utils'

interface PostCardProps {
  post: Post
}

export default function PostCard({ post }: PostCardProps) {
  const featuredImage = post.metadata?.featured_image
  const author = post.metadata?.author
  const category = post.metadata?.category
  const tags = parseTags(getMetafieldValue(post.metadata?.tags))
  const title = getMetafieldValue(post.metadata?.title) || post.title

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      <Link href={`/posts/${post.slug}`} className="block">
        <div className="relative aspect-[16/9] overflow-hidden bg-gray-100">
          {featuredImage ? (
            <img
              src={`${featuredImage.imgix_url}?w=800&h=450&fit=crop&auto=format,compress`}
              alt={title}
              width={400}
              height={225}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-brand-50 text-4xl">
              📝
            </div>
          )}
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        {category && (
          <Link
            href={`/categories/${category.slug}`}
            className="mb-2 inline-block w-fit rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-brand-700 transition-colors hover:bg-brand-100"
          >
            {getMetafieldValue(category.metadata?.name) || category.title}
          </Link>
        )}

        <Link href={`/posts/${post.slug}`}>
          <h3 className="font-serif text-xl font-bold leading-snug text-gray-900 transition-colors group-hover:text-brand-600">
            {title}
          </h3>
        </Link>

        {tags.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-2">
            {tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="rounded-md bg-gray-100 px-2 py-0.5 text-xs text-gray-600"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}

        <div className="mt-auto flex items-center gap-3 pt-5">
          {author && (
            <>
              {author.metadata?.avatar ? (
                <img
                  src={`${author.metadata.avatar.imgix_url}?w=64&h=64&fit=crop&auto=format,compress`}
                  alt={getMetafieldValue(author.metadata?.name) || author.title}
                  width={32}
                  height={32}
                  className="h-8 w-8 rounded-full object-cover"
                />
              ) : (
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-100 text-sm">
                  👤
                </div>
              )}
              <span className="text-sm font-medium text-gray-700">
                {getMetafieldValue(author.metadata?.name) || author.title}
              </span>
            </>
          )}
          <span className="ml-auto text-xs text-gray-400">
            {formatDate(post.created_at)}
          </span>
        </div>
      </div>
    </article>
  )
}