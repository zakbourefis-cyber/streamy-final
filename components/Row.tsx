// components/Row.tsx
'use client'
import { useEffect, useState } from 'react'
import { fetchTMDB } from '@/lib/tmdb'
import MovieCard from './MovieCard'
import type { TMDBItem } from '@/types/tmdb'

interface Props { title: string; endpoint: string; onPlay: (item: TMDBItem) => void }

export default function Row({ title, endpoint, onPlay }: Props) {
  const [items, setItems] = useState<TMDBItem[]>([])

  useEffect(() => {
    fetchTMDB<{ results: TMDBItem[] }>(endpoint)
      .then(data => setItems(data.results.filter(i => i.poster_path)))
  }, [endpoint])

  if (items.length === 0) return null

  return (
    <div className="pl-4 md:pl-8 py-4 space-y-2">
      <h2 className="text-white text-lg md:text-xl font-bold">{title}</h2>
      <div className="flex gap-2 md:gap-3 overflow-x-auto hide-scroll pb-16 pt-4 pr-8 -ml-4 pl-4 md:-ml-8 md:pl-8">
        {items.map(item => (
          <MovieCard key={item.id} item={item} onPlay={onPlay} />
        ))}
      </div>
    </div>
  )
}