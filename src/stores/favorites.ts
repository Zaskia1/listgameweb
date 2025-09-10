import { defineStore } from 'pinia'
import type { Game } from '@/types/rawg'

const KEY = 'favorites'

function load(): Record<number, Game> {
  try { return JSON.parse(localStorage.getItem(KEY) || '{}') } catch { return {} }
}

export const useFavoritesStore = defineStore('favorites', {
  state: () => ({ map: load() as Record<number, Game> }),
  getters: {
    list: (s) => Object.values(s.map),
    has: (s) => (id: number) => !!s.map[id],
  },
  actions: {
    toggle(game: Game) {
      if (this.map[game.id]) delete this.map[game.id]
      else this.map[game.id] = game
      localStorage.setItem(KEY, JSON.stringify(this.map))
    }
  }
})
