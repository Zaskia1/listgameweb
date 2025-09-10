const API_KEY = "a7b160d1661d4ad5b3009a566e196912";
const BASE_URL = "https://api.rawg.io/api";

export async function fetchGames(page = 1, pageSize = 20) {
  const res = await fetch(`${BASE_URL}/games?page=${page}&page_size=${pageSize}&key=${API_KEY}`);
  return res.json();
}

export async function searchGames(query: string) {
  const res = await fetch(`${BASE_URL}/games?search=${query}&key=${API_KEY}`);
  return res.json();
}

export async function fetchGameDetail(id: number) {
  const res = await fetch(`${BASE_URL}/games/${id}?key=${API_KEY}`);
  return res.json();
}
