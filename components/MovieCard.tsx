// components/MovieCard.tsx
'use client'
import { motion } from 'framer-motion'
import { Play, Plus, Check, ChevronDown } from 'lucide-react'
import { TMDB_IMG } from '@/lib/tmdb'
import { useAppStore } from '@/store/useAppStore'
import type { TMDBItem } from '@/types/tmdb'

interface Props { item: TMDBItem; onPlay: (item: TMDBItem) => void }

export default function MovieCard({ item, onPlay }: Props) {
  const { isInList, addToList, removeFromList } = useAppStore()
  const inList = isInList(item.id)
  const title = item.title || item.name

  if (!item.poster_path) return null

  return (
    <motion.div
      className="relative flex-shrink-0 w-[130px] md:w-[180px] cursor-pointer rounded-md"
      whileHover={{ scale: 1.15, zIndex: 30 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
    >
      <img
        src={`${TMDB_IMG}/w342${item.poster_path}`}
        alt={title}
        className="w-full h-auto object-cover rounded-md shadow-lg"
      />
      
      <motion.div
        className="absolute top-full left-0 right-0 bg-[#181818] rounded-b-md p-3 shadow-2xl opacity-0 invisible"
        initial={{ opacity: 0, y: -10 }}
        whileHover={{ opacity: 1, y: 0, visibility: "visible" }}
        transition={{ delay: 0.2 }}
      >
        <div className="flex gap-2 mb-3 items-center">
          <button onClick={() => onPlay(item)}
            className="bg-white rounded-full w-8 h-8 flex items-center justify-center hover:bg-gray-200 transition">
            <Play size={14} fill="black" color="black" className="ml-0.5" />
          </button>
          <button onClick={() => inList ? removeFromList(item.id) : addToList(item)}
            className="border-2 border-gray-500 bg-black/50 rounded-full w-8 h-8 flex items-center justify-center hover:border-white transition">
            {inList ? <Check size={14} className="text-white" /> : <Plus size={14} className="text-white" />}
          </button>
          <button className="ml-auto border-2 border-gray-500 bg-black/50 rounded-full w-8 h-8 flex items-center justify-center hover:border-white transition">
            <ChevronDown size={14} className="text-white" />
          </button>
        </div>
        
        <div className="flex gap-2 text-xs mb-1 items-center">
          <span className="text-green-400 font-bold">{Math.round((item.vote_average || 0) * 10)}% Recommandé</span>
          <span className="text-gray-400 border border-gray-600 px-1 text-[10px]">HD</span>
        </div>
        <p className="text-white text-xs truncate font-medium mt-1">{title}</p>
      </motion.div>
    </motion.div>
  )
}