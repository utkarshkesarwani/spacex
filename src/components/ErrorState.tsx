export default function ErrorState({ message }: { message: string }) {
  return (
    <div role="alert" className="rounded border border-red-300 bg-red-50 dark:bg-red-950/30 p-4 text-red-700 dark:text-red-300">
      {message}
    </div>
  )
}