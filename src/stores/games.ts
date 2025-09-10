import { defineStore } from 'pinia'
import { api } from '@/lib/api'
import type { Game } from '@/types/rawg'

export const useGamesStore = defineStore('games', {
  state: () => ({
    items: [] as Game[],
    isLoading: false,
    error: null as string | null,
    page: 1,
    pageSize: 20,
    total: 0,
    search: '' as string,
    hasNext: false,
    hasPrev: false,
  }),
  getters: {
    totalPages: (s) => Math.ceil(s.total / s.pageSize || 1),
  },
  actions: {
    async fetch() {
      this.isLoading = true; this.error = null
      try {
        const res = await api.listGames(this.page, this.pageSize, this.search || undefined)
        this.items = res.results
        this.total = res.count
        this.hasNext = !!res.next
        this.hasPrev = !!res.previous
      } catch (e: any) {
        this.error = e?.message ?? 'Gagal memuat data'
      } finally {
        this.isLoading = false
      }
    },
    setSearch(q: string) { this.search = q; this.page = 1; this.fetch() },
    nextPage() { if (this.hasNext) { this.page++; this.fetch() }},
    prevPage() { if (this.page > 1) { this.page--; this.fetch() }},
    goTo(p: number) { this.page = p; this.fetch() },
  }
})
