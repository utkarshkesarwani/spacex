export default function EmptyState({ title, description }: { title: string; description?: string }) {
  return (
    <div className="text-center py-10">
      <p className="text-lg font-medium">{title}</p>
      {description && <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-2">{description}</p>}
    </div>
  )
}