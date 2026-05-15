'use client'
import { useEffect, useState } from 'react'
import { Play, Info } from 'lucide-react'
import { fetchTMDB, endpoints, TMDB_IMG } from '@/lib/tmdb'
import type { TMDBItem } from '@/types/tmdb'

interface Props { onPlay: (item: TMDBItem) => void }

export default function Hero({ onPlay }: Props) {
  const [movie, setMovie] = useState<TMDBItem | null>(null)

  useEffect(() => {
    fetchTMDB<{ results: TMDBItem[] }>(endpoints.trending)
      .then(data => {
        const validMovies = data.results.slice(0, 10).filter(m => m.backdrop_path);
        setMovie(validMovies[Math.floor(Math.random() * validMovies.length)]);
      })
  }, [])

  if (!movie) return <div className="h-[80vh] bg-[#141414] animate-pulse" />

  const title = movie.title || movie.name

  return (
    <div className="relative h-[65vh] md:h-[85vh] w-full">
      <div 
        className="absolute inset-0 bg-cover bg-center transition-opacity duration-1000" 
        style={{ backgroundImage: `url(${TMDB_IMG}/original${movie.backdrop_path})` }} 
      />
      {/* On ajoute pointer-events-none ici pour ne pas bloquer les clics */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/40 to-transparent pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-[#141414]/20 to-transparent pointer-events-none" />
      
      {/* On ajoute z-20 ici pour que le texte et les boutons passent au-dessus */}
      <div className="absolute bottom-[20%] left-4 md:left-8 max-w-2xl z-20">
        <h1 className="text-4xl md:text-7xl font-bold text-white mb-4 drop-shadow-2xl">{title}</h1>
        <p className="text-gray-200 text-sm md:text-lg line-clamp-3 mb-6 drop-shadow-lg font-medium max-w-xl">
          {movie.overview}
        </p>
        
        <div className="flex gap-3 md:gap-4 relative z-30">
          <button onClick={() => onPlay(movie)} 
            className="bg-white text-black px-6 py-2 md:px-8 md:py-3 rounded flex items-center gap-2 font-bold hover:bg-white/80 transition shadow-lg cursor-pointer">
            <Play size={22} fill="black" /> Lecture
          </button>
          <button className="bg-gray-500/60 text-white px-6 py-2 md:px-8 md:py-3 rounded flex items-center gap-2 font-bold hover:bg-gray-500/40 transition backdrop-blur-sm cursor-pointer">
            <Info size={22} /> Plus d'infos
          </button>
        </div>
      </div>
    </div>
  )
}