import { useMemo } from 'react'

type FiltersProps = {
  query: string
  onQuery: (v: string) => void
  year: string
  onYear: (v: string) => void
  successOnly: boolean
  onSuccessOnly: (v: boolean) => void
  favoritesOnly: boolean
  onFavoritesOnly: (v: boolean) => void
  yearsAvailable: number[]
}

export default function Filters(props: FiltersProps) {
  const years = useMemo(() => props.yearsAvailable.sort((a, b) => b - a), [props.yearsAvailable])
  return (
    <div className="flex flex-wrap items-end gap-3">
      <div className="flex-1 min-w-60">
        <label htmlFor="query" className="block text-sm font-medium">Search mission</label>
        <input
          id="query"
          type="text"
          value={props.query}
          onChange={(e) => props.onQuery(e.target.value)}
          placeholder="e.g., Falcon, Starlink, Crew"
          className="mt-1 w-full rounded border px-3 py-2 bg-white dark:bg-zinc-900"
        />
      </div>

      <div>
        <label htmlFor="year" className="block text-sm font-medium">Launch year</label>
        <select
          id="year"
          value={props.year}
          onChange={(e) => props.onYear(e.target.value)}
          className="mt-1 rounded border px-3 py-2 bg-white dark:bg-zinc-900"
        >
          <option value="">All years</option>
          {years.map(y => (
            <option key={y} value={y}>{y}</option>
          ))}
        </select>
      </div>

      <label className="inline-flex items-center gap-2 text-sm">
        <input type="checkbox" checked={props.successOnly} onChange={(e) => props.onSuccessOnly(e.target.checked)} />
        Successful only
      </label>

      <label className="inline-flex items-center gap-2 text-sm">
        <input type="checkbox" checked={props.favoritesOnly} onChange={(e) => props.onFavoritesOnly(e.target.checked)} />
        Favorites only
      </label>
    </div>
  )
}