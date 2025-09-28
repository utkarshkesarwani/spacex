import type { Launch, Rocket, LaunchWithRocket } from '../types'

const API_BASE = 'https://api.spacexdata.com/v4'

export async function fetchLaunches(): Promise<Launch[]> {
  const res = await fetch(`${API_BASE}/launches`)
  if (!res.ok) throw new Error('Failed to fetch launches')
  return res.json()
}

export async function fetchRockets(): Promise<Rocket[]> {
  const res = await fetch(`${API_BASE}/rockets`)
  if (!res.ok) throw new Error('Failed to fetch rockets')
  return res.json()
}

export async function fetchLaunchById(id: string): Promise<Launch> {
  const res = await fetch(`${API_BASE}/launches/${id}`)
  if (!res.ok) throw new Error('Failed to fetch launch')
  return res.json()
}

export async function getLaunchesWithRocketNames(): Promise<LaunchWithRocket[]> {
  const [launches, rockets] = await Promise.all([fetchLaunches(), fetchRockets()])
  const rocketMap = new Map<string, string>(rockets.map(r => [r.id, r.name]))
  return launches.map(l => ({ ...l, rocketName: rocketMap.get(l.rocket) }))
}