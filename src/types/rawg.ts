export interface PlatformRef { platform: { id: number; name: string; slug: string } }

export interface Game {
  id: number
  name: string
  background_image: string | null
  rating: number
  released: string | null
  platforms: PlatformRef[]
}

export interface PagedResponse<T> {
  count: number
  next: string | null
  previous: string | null
  results: T[]
}

export interface GameDetail extends Game {
  description_raw: string
  genres: { id: number; name: string }[]
  website: string | null
}
