'use client'

import { useEffect, useState } from 'react'

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className="fixed top-0 w-full z-50 px-4 sm:px-6 lg:px-8 py-6 flex items-center justify-between">
      <a
        href="/"
        className={`transition-opacity duration-300 ${scrolled ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://cularcreative.com/wp-content/uploads/2025/04/Full-Logo-green-1024x250.png"
          alt="Cular Creative"
          className="h-9 w-auto"
        />
      </a>
      <button className="px-6 py-2.5 bg-primary text-white rounded-full font-semibold text-sm tracking-wide hover:bg-primary/90 transition">
        MENU
      </button>
    </nav>
  )
}
