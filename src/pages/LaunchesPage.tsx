import { useEffect, useMemo, useState } from 'react'
import { useLocation, useNavigate, useParams } from 'react-router-dom'
import { getLaunchesWithRocketNames, fetchLaunchById } from '../api/spacex'
import type { LaunchWithRocket, Launch } from '../types'
import { useDebounce } from '../hooks/useDebounce'
import { useFavorites } from '../context/FavoritesContext'
import Filters from '../components/Filters'
import LaunchCard from '../components/LaunchCard'
import Modal from '../components/Modal'
import EmptyState from '../components/EmptyState'
import ErrorState from '../components/ErrorState'
import { Skeleton } from '../components/Skeleton'

export default function LaunchesPage() {
  const [launches, setLaunches] = useState<LaunchWithRocket[] | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [query, setQuery] = useState('')
  const [year, setYear] = useState('')
  const [successOnly, setSuccessOnly] = useState(false)
  const [favoritesOnly, setFavoritesOnly] = useState(false)
  const debouncedQuery = useDebounce(query, 400)
  const { favorites } = useFavorites()

  useEffect(() => {
    let mounted = true
    getLaunchesWithRocketNames()
      .then((data) => {
        if (!mounted) return
        setLaunches(data)
      })
      .catch((e) => setError(e.message || 'Failed to load'))
    return () => { mounted = false }
  }, [])

  const yearsAvailable = useMemo(() => {
    if (!launches) return [] as number[]
    const years = new Set<number>()
    for (const l of launches) years.add(new Date(l.date_utc).getFullYear())
    return Array.from(years).sort((a, b) => a - b)
  }, [launches])

  const filtered = useMemo(() => {
    if (!launches) return [] as LaunchWithRocket[]
    return launches.filter((l) => {
      const matchesQuery = debouncedQuery
        ? l.name.toLowerCase().includes(debouncedQuery.toLowerCase())
        : true
      const matchesYear = year ? new Date(l.date_utc).getFullYear().toString() === year : true
      const matchesSuccess = successOnly ? l.success === true : true
      const matchesFavorite = favoritesOnly ? favorites.has(l.id) : true
      return matchesQuery && matchesYear && matchesSuccess && matchesFavorite
    })
  }, [launches, debouncedQuery, year, successOnly, favoritesOnly, favorites])

  return (
    <div>
      <section aria-label="Filters" className="mb-6">
        <Filters
          query={query}
          onQuery={setQuery}
          year={year}
          onYear={setYear}
          successOnly={successOnly}
          onSuccessOnly={setSuccessOnly}
          favoritesOnly={favoritesOnly}
          onFavoritesOnly={setFavoritesOnly}
          yearsAvailable={yearsAvailable}
        />
      </section>

      <section aria-label="Launches">
        {!launches && !error && (
          <div className="grid gap-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <Skeleton key={i} className="h-24" />
            ))}
          </div>
        )}

        {error && <ErrorState message={error} />}

        {launches && filtered.length === 0 && (
          <EmptyState title="No missions match your filters" description="Try adjusting filters or search." />
        )}

        {filtered.length > 0 && (
          <div className="grid gap-3">
            {filtered.map((l) => (
              <LaunchCard key={l.id} launch={l} />
            ))}
          </div>
        )}
      </section>

      <DetailModalLayer />
    </div>
  )
}

function DetailModalLayer() {
  const location = useLocation() as any
  const background = location.state && location.state.background
  const params = useParams<{ id: string }>()
  const navigate = useNavigate()

  const [launch, setLaunch] = useState<Launch | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const id = params.id
    if (!id) return
    fetchLaunchById(id)
      .then(setLaunch)
      .catch((e) => setError(e.message || 'Failed to load'))
  }, [params.id])

  if (!background || !params.id) return null

  return (
    <Modal onClose={() => navigate(-1)}>
      {!launch && !error && (
        <div className="space-y-3">
          <Skeleton className="h-6" />
          <Skeleton className="h-24" />
        </div>
      )}
      {error && <ErrorState message={error} />}
      {launch && <LaunchDetail launch={launch} />}
    </Modal>
  )
}

function LaunchDetail({ launch }: { launch: Launch }) {
  const patch = launch.links.patch?.large ?? launch.links.patch?.small ?? undefined
  return (
    <article className="space-y-4">
      <header className="flex gap-3 items-center">
        {patch && <img src={patch} alt="Mission patch" className="size-16 rounded bg-zinc-100 dark:bg-zinc-800 object-contain" />}
        <div>
          <h2 className="text-xl font-semibold">{launch.name}</h2>
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            {new Date(launch.date_utc).toLocaleString()}
          </p>
        </div>
      </header>

      {launch.details && <p className="text-sm leading-6">{launch.details}</p>}

      <div className="flex gap-3 text-sm">
        {launch.links.wikipedia && (
          <a className="underline text-blue-600" href={launch.links.wikipedia} target="_blank" rel="noreferrer">Wikipedia</a>
        )}
        {launch.links.webcast && (
          <a className="underline text-blue-600" href={launch.links.webcast} target="_blank" rel="noreferrer">Webcast</a>
        )}
      </div>
    </article>
  )
}