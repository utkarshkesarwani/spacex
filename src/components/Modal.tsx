import { useEffect } from 'react'

export default function Modal({ children, onClose }: { children: React.ReactNode; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} aria-hidden="true" />
      <div className="relative mx-auto mt-10 max-w-2xl rounded-lg bg-white dark:bg-zinc-900 shadow-lg border border-zinc-200 dark:border-zinc-800 p-4">
        <button onClick={onClose} className="absolute right-3 top-3 rounded p-1 text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800" aria-label="Close">
          ✕
        </button>
        {children}
      </div>
    </div>
  )
}