// app/page.tsx
'use client'
import { useState } from 'react'
import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import Row from '@/components/Row'
import PlayerModal from '@/components/PlayerModal'
import { endpoints } from '@/lib/tmdb'
import type { TMDBItem } from '@/types/tmdb'

export default function Home() {
  const [playingItem, setPlayingItem] = useState<TMDBItem | null>(null)

  return (
    <main className="min-h-screen bg-[#141414] overflow-hidden">
      <Navbar />
      
      <Hero onPlay={setPlayingItem} />

      <div className="-mt-16 md:-mt-32 relative z-20 pb-20">
        <Row title="Tendances Netflix" endpoint={endpoints.trending} onPlay={setPlayingItem} />
        <Row title="Anime Japonais" endpoint={endpoints.anime} onPlay={setPlayingItem} />
        <Row title="Séries Populaires" endpoint={endpoints.tvSeries} onPlay={setPlayingItem} />
        <Row title="Films à Succès" endpoint={endpoints.popular} onPlay={setPlayingItem} />
        <Row title="Les mieux notés" endpoint={endpoints.topRated} onPlay={setPlayingItem} />
      </div>

      {playingItem && (
        <PlayerModal item={playingItem} onClose={() => setPlayingItem(null)} />
      )}
    </main>
  )
}