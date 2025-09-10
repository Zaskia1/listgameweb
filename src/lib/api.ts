import type { Game, GameDetail, PagedResponse } from '@/types/rawg'

const API_KEY = "a7b160d1661d4ad5b3009a566e196912"
const BASE_URL = "https://api.rawg.io/api"

function buildParams(params: Record<string, string | number | boolean | undefined>) {
  const p = new URLSearchParams({ key: API_KEY })
  Object.entries(params).forEach(([k, v]) => {
    if (v !== undefined && v !== null && v !== '') {
      p.set(k, String(v))
    }
  })
  return p.toString()
}

async function http<T>(path: string, params: Record<string, string | number | boolean | undefined> = {}): Promise<T> {
  const url = `${BASE_URL}${path}?${buildParams(params)}`
  const res = await fetch(url)

  if (!res.ok) {
    const text = await res.text()
    throw new Error(`HTTP ${res.status}: ${text}`)
  }

  return res.json() as Promise<T>
}

export const api = {
  listGames: (page = 1, pageSize = 20, search?: string) =>
    http<PagedResponse<Game>>('/games', { page, page_size: pageSize, search }),
    
  gameById: (id: number | string) =>
    http<GameDetail>(`/games/${id}`),
}
