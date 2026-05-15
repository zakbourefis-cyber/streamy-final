// components/Navbar.tsx
'use client'
import { useState, useEffect } from 'react'
import { Search, Bell, User } from 'lucide-react'

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 0)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav className={`fixed top-0 w-full z-40 transition-colors duration-300 ${isScrolled ? 'bg-[#141414]' : 'bg-gradient-to-b from-black/80 to-transparent'} px-4 md:px-8 py-4 flex items-center justify-between`}>
      <div className="flex items-center gap-8">
        <h1 className="text-[#E50914] font-bold text-2xl md:text-3xl cursor-pointer tracking-wider">STREAMY</h1>
        <ul className="hidden md:flex gap-5 text-sm font-medium text-gray-300">
          <li className="text-white cursor-pointer font-semibold">Accueil</li>
          <li className="cursor-pointer hover:text-gray-400 transition">Séries</li>
          <li className="cursor-pointer hover:text-gray-400 transition">Films</li>
          <li className="cursor-pointer hover:text-gray-400 transition">Ma Liste</li>
        </ul>
      </div>
      <div className="flex items-center gap-6 text-white">
        <Search className="w-5 h-5 cursor-pointer hover:text-gray-300 transition hidden md:block" />
        <Bell className="w-5 h-5 cursor-pointer hover:text-gray-300 transition hidden md:block" />
        <div className="w-8 h-8 bg-blue-600 rounded cursor-pointer flex items-center justify-center">
          <User className="w-5 h-5" />
        </div>
      </div>
    </nav>
  )
}