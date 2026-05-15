export const TMDB_BASE = 'https://api.themoviedb.org/3';
export const TMDB_IMG  = 'https://image.tmdb.org/t/p';
// ⚠️ Remets bien ta clé API ici !
export const API_KEY   = 'b216f43993c710e69839ae614032ec86'; 

export const endpoints = {
  trending:  'trending/all/week?',
  popular:   'movie/popular?',
  tvSeries:  'tv/popular?',
  anime:     'discover/tv?with_genres=16&with_original_language=ja&',
  topRated:  'movie/top_rated?',
};

export async function fetchTMDB<T>(endpoint: string): Promise<T> {
  const res = await fetch(`${TMDB_BASE}/${endpoint}api_key=${API_KEY}&language=fr-FR`);
  if (!res.ok) throw new Error(`TMDB Error: ${res.status}`);
  return res.json();
}