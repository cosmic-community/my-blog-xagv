interface EmptyStateProps {
  emoji?: string
  title: string
  message?: string
}

export default function EmptyState({ emoji = '📭', title, message }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-gray-200 bg-gray-50 px-6 py-16 text-center">
      <span className="text-5xl">{emoji}</span>
      <h3 className="mt-4 font-serif text-xl font-bold text-gray-900">{title}</h3>
      {message && <p className="mt-2 max-w-md text-sm text-gray-500">{message}</p>}
    </div>
  )
}