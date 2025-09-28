import { Link, useLocation } from 'react-router-dom'
import Badge from './Badge'
import { useFavorites } from '../context/FavoritesContext'
import type { LaunchWithRocket } from '../types'

export default function LaunchCard({ launch }: { launch: LaunchWithRocket }) {
  const { isFavorite, toggleFavorite } = useFavorites()
  const location = useLocation()
  const success = launch.success
  const date = new Date(launch.date_utc)
  const patch = launch.links.patch?.small ?? undefined

  return (
    <div className="group rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 flex gap-4">
      <img
        src={patch || '/vite.svg'}
        alt="Mission patch"
        className="size-16 rounded bg-zinc-100 dark:bg-zinc-800 object-contain"
      />
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <Link to={`/launch/${launch.id}`} state={{ background: location }} className="font-medium truncate hover:underline">
            {launch.name}
          </Link>
          <Badge>{success ? 'Success' : success === false ? 'Failed' : 'TBD'}</Badge>
        </div>
        <div className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
          {date.toLocaleDateString()} • {launch.rocketName || 'Unknown Rocket'}
        </div>
        {launch.details && (
          <p className="mt-2 text-sm line-clamp-2 text-zinc-700 dark:text-zinc-300">
            {launch.details}
          </p>
        )}
      </div>
      <button
        onClick={() => toggleFavorite(launch.id)}
        aria-pressed={isFavorite(launch.id)}
        className="self-start rounded border px-2 py-1 text-sm hover:bg-zinc-50 dark:hover:bg-zinc-800"
      >
        {isFavorite(launch.id) ? (
          <span><span className="text-yellow-500">★</span> Favorite</span>
        ) : (
          <span><span>☆</span> Favorite</span>
        )}
      </button>
    </div>
  )
}