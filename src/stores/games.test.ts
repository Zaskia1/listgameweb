import { setActivePinia, createPinia } from 'pinia'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { useGamesStore } from './games'

beforeEach(() => {
  setActivePinia(createPinia())
  vi.restoreAllMocks()
})

it('fetch() mengisi items dari API', async () => {
  vi.spyOn(global, 'fetch').mockResolvedValueOnce(new Response(JSON.stringify({
    count: 1, next: null, previous: null,
    results: [{ id: 1, name: 'Halo', background_image: null, rating: 4.5, released: '2020-01-01', platforms: [] }]
  })))
  const s = useGamesStore()
  await s.fetch()
  expect(s.items.length).toBe(1)
  expect(s.total).toBe(1)
})
