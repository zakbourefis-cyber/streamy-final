// components/PlayerModal.tsx
'use client'
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Play } from 'lucide-react'
import { fetchTMDB } from '@/lib/tmdb'
import type { TMDBItem } from '@/types/tmdb'

interface Props { item: TMDBItem; onClose: () => void }

export default function PlayerModal({ item, onClose }: Props) {
  const isTV = item.media_type === 'tv' || !!item.first_air_date
  const [season, setSeason] = useState(1)
  const [episode, setEpisode] = useState(1)
  const [totalSeasons, setTotalSeasons] = useState(1)
  const [src, setSrc] = useState('')

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [])

  useEffect(() => {
    if (isTV) {
      fetchTMDB<{ number_of_seasons: number }>(`tv/${item.id}?`)
        .then(d => setTotalSeasons(d.number_of_seasons || 1))
    }
    buildUrl()
  }, [item])

  const buildUrl = () => {
    const url = isTV
      ? `https://vidsrc.to/embed/tv/${item.id}/${season}/${episode}`
      : `https://vidsrc.to/embed/movie/${item.id}`
    setSrc(url)
  }

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 bg-black/95 z-50 flex flex-col items-center justify-center p-4"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      >
        <button onClick={onClose}
          className="absolute top-4 right-4 md:top-8 md:right-8 border-2 border-gray-600 rounded-full w-10 h-10 flex items-center justify-center hover:border-white transition hover:bg-white/10 z-50">
          <X size={18} className="text-white" />
        </button>
        
        <h2 className="text-2xl font-bold mb-4 text-center text-white">{item.title || item.name}</h2>
        
        {isTV && (
          <motion.div
            className="flex gap-4 items-center bg-[#1e1e1e] border border-gray-700 rounded-lg p-3 mb-4 flex-wrap justify-center shadow-xl"
            initial={{ y: -10, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>
            <label className="text-gray-300 text-sm flex items-center gap-2 font-medium">
              Saison
              <select value={season} onChange={e => setSeason(+e.target.value)}
                className="bg-[#2a2a2a] border border-gray-600 text-white rounded px-2 py-1 text-sm ml-1 outline-none focus:border-white">
                {Array.from({ length: Math.max(1, totalSeasons) }, (_, i) => (
                  <option key={i+1} value={i+1}>{i+1}</option>
                ))}
              </select>
            </label>
            <label className="text-gray-300 text-sm flex items-center gap-2 font-medium">
              Épisode
              <input type="number" min={1} max={999} value={episode}
                onChange={e => setEpisode(+e.target.value)}
                className="bg-[#2a2a2a] border border-gray-600 text-white rounded w-16 px-2 py-1 text-sm text-center ml-1 outline-none focus:border-white" />
            </label>
            <button onClick={buildUrl}
              className="bg-[#E50914] text-white px-5 py-1.5 rounded font-bold text-sm flex items-center gap-1.5 hover:bg-red-700 transition shadow-lg">
              <Play size={14} fill="white" /> Lire
            </button>
          </motion.div>
        )}
        
        <div className="w-full max-w-5xl aspect-video bg-black rounded-xl overflow-hidden shadow-2xl border border-gray-800 relative">
          {src ? (
            <iframe src={src} className="w-full h-full absolute inset-0" allowFullScreen allow="autoplay; fullscreen" />
          ) : (
            <div className="flex items-center justify-center h-full text-gray-500">Chargement du flux vidéo...</div>
          )}
        </div>
      </motion.div>
    </AnimatePresence>
  )
}