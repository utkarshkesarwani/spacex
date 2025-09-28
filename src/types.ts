export type Launch = {
  id: string
  name: string
  date_utc: string
  success: boolean | null
  rocket: string
  details: string | null
  links: {
    patch?: { small?: string | null; large?: string | null }
    wikipedia?: string | null
    webcast?: string | null
  }
}

export type Rocket = {
  id: string
  name: string
}

export type LaunchWithRocket = Launch & { rocketName?: string }