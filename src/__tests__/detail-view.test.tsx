import { describe, expect, it, beforeEach, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import { createMemoryRouter, RouterProvider } from 'react-router-dom'
import App from '../App'
import LaunchesPage from '../pages/LaunchesPage'
import { FavoritesProvider } from '../context/FavoritesContext'

const launches = [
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

const launchDetail = {
  id: '2',
  name: 'Starlink-15',
  date_utc: '2020-10-24T15:31:00.000Z',
  success: true,
  rocket: 'r2',
  details: 'Deployment for Starlink satellites detailed info',
  links: { patch: { small: null, large: null }, wikipedia: 'https://example.com/wiki', webcast: 'https://example.com/webcast' },
} as any

function mockFetch() {
  vi.stubGlobal('fetch', vi.fn(async (url: string) => {
    if (url.includes('/launches/2')) {
      return { ok: true, json: async () => launchDetail } as any
    }
    if (url.includes('/launches')) {
      return { ok: true, json: async () => launches } as any
    }
    if (url.includes('/rockets')) {
      return { ok: true, json: async () => [{ id: 'r2', name: 'Falcon 9' }] } as any
    }
    return { ok: false } as any
  }))
}

describe('Detail view rendering', () => {
  beforeEach(() => {
    mockFetch()
  })

  it('renders detail modal with links when navigating to /launch/:id', async () => {
    const router = createMemoryRouter(
      [
        {
          path: '/',
          element: <App />,
          children: [
            { index: true, element: <LaunchesPage /> },
            { path: 'launch/:id', element: <LaunchesPage /> },
          ],
        },
      ],
      {
        initialEntries: [
          { pathname: '/' },
          { pathname: '/launch/2', state: { background: { pathname: '/' } } },
        ],
        initialIndex: 1,
      }
    )

    render(
      <FavoritesProvider>
        <RouterProvider router={router} />
      </FavoritesProvider>
    )

    // Modal content
    expect(await screen.findByRole('heading', { name: /Starlink-15/i })).toBeInTheDocument()
    expect(screen.getByText(/Deployment for Starlink satellites detailed info/i)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Wikipedia/i })).toHaveAttribute('href', 'https://example.com/wiki')
    expect(screen.getByRole('link', { name: /Webcast/i })).toHaveAttribute('href', 'https://example.com/webcast')
  })
})