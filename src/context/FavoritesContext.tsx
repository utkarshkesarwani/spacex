import { createContext, useContext, useEffect, useMemo, useState } from 'react'

type FavoritesContextType = {
  favorites: Set<string>
  toggleFavorite: (id: string) => void
  isFavorite: (id: string) => boolean
}

const FavoritesContext = createContext<FavoritesContextType | null>(null)

const LS_KEY = 'favorites'

export function FavoritesProvider({ children }: { children: React.ReactNode }) {
  const [favorites, setFavorites] = useState<Set<string>>(new Set())

  useEffect(() => {
    try {
      const raw = localStorage.getItem(LS_KEY)
      if (raw) setFavorites(new Set(JSON.parse(raw)))
    } catch {}
  }, [])

  useEffect(() => {
    try {
      localStorage.setItem(LS_KEY, JSON.stringify(Array.from(favorites)))
    } catch {}
  }, [favorites])

  const api = useMemo<FavoritesContextType>(() => ({
    favorites,
    toggleFavorite: (id: string) => {
      setFavorites(prev => {
        const next = new Set(prev)
        next.has(id) ? next.delete(id) : next.add(id)
        return next
      })
    },
    isFavorite: (id: string) => favorites.has(id),
  }), [favorites])

  return <FavoritesContext.Provider value={api}>{children}</FavoritesContext.Provider>
}

export function useFavorites() {
  const ctx = useContext(FavoritesContext)
  if (!ctx) throw new Error('useFavorites must be used within FavoritesProvider')
  return ctx
}