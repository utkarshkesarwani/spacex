import { describe, expect, it, beforeEach, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import LaunchesPage from '../pages/LaunchesPage'
import { FavoritesProvider } from '../context/FavoritesContext'

const launches = [
  {
    id: '1',
    name: 'FalconSat',
    date_utc: '2006-03-24T22:30:00.000Z',
    success: false,
    rocket: 'r1',
    details: 'Engine failure at 33 seconds and loss of vehicle',
    links: { patch: { small: null, large: null }, wikipedia: null, webcast: null },
    rocketName: 'Falcon 1',
  },
] as any

function mockFetch() {
  vi.stubGlobal('fetch', vi.fn(async (url: string) => {
    if (url.includes('/launches')) {
      return { ok: true, json: async () => launches } as any
    }
    if (url.includes('/rockets')) {
      return { ok: true, json: async () => [{ id: 'r1', name: 'Falcon 1' }] } as any
    }
    return { ok: false } as any
  }))
}

describe('Favorites toggle and persistence', () => {
  beforeEach(() => {
    mockFetch()
    // Clear localStorage
    localStorage.clear()
  })

  it('toggles favorite and persists to localStorage', async () => {
    render(
      <FavoritesProvider>
        <LaunchesPage />
      </FavoritesProvider>
    )

    const favBtn = await screen.findByRole('button', { name: /favorite/i })
    expect(favBtn).toHaveTextContent('☆')
    await userEvent.click(favBtn)
    expect(favBtn).toHaveTextContent('★')

    const raw = localStorage.getItem('favorites')
    expect(raw).toBeTruthy()
    const ids = JSON.parse(raw!)
    expect(ids).toContain('1')
  })
})