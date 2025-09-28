import { describe, expect, it, beforeEach, vi } from 'vitest'
import { render, screen, within } from '@testing-library/react'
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
  {
    id: '2',
    name: 'Starlink-15',
    date_utc: '2020-10-24T15:31:00.000Z',
    success: true,
    rocket: 'r2',
    details: 'Deployment for Starlink satellites',
    links: { patch: { small: null, large: null }, wikipedia: null, webcast: null },
    rocketName: 'Falcon 9',
  },
] as any

function mockFetch() {
  vi.stubGlobal('fetch', vi.fn(async (url: string) => {
    if (url.includes('/launches')) {
      return { ok: true, json: async () => launches } as any
    }
    if (url.includes('/rockets')) {
      return { ok: true, json: async () => [{ id: 'r1', name: 'Falcon 1' }, { id: 'r2', name: 'Falcon 9' }] } as any
    }
    return { ok: false } as any
  }))
}

describe('Launches filtering', () => {
  beforeEach(() => {
    mockFetch()
  })

  it('renders and filters by search and year and success', async () => {
    render(
      <FavoritesProvider>
        <LaunchesPage />
      </FavoritesProvider>
    )

    // Wait for items to render
    const cards = await screen.findAllByRole('button', { name: /favorite/i })
    expect(cards.length).toBe(2)

    // Search for Starlink
    const search = screen.getByLabelText(/search mission/i)
    await userEvent.type(search, 'Starlink')

    const filteredBtns = await screen.findAllByRole('button', { name: /favorite/i })
    expect(filteredBtns.length).toBe(1)
    expect(screen.getByText(/Starlink-15/)).toBeInTheDocument()

    // Filter by success only
    const successToggle = screen.getByLabelText(/successful only/i)
    await userEvent.click(successToggle)
    expect(screen.getByText(/Starlink-15/)).toBeInTheDocument()

    // Filter by year 2006 (should remove Starlink and leave none)
    const yearSelect = screen.getByLabelText(/launch year/i)
    await userEvent.selectOptions(yearSelect, '2006')
    expect(await screen.findByText(/No missions match/)).toBeInTheDocument()
  })
})