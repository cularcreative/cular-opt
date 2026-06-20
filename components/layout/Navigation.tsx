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
    <>
      <a
        href="/"
        className={`fixed left-5 top-5 z-100 transition-opacity duration-300 md:left-8.75 md:top-8.75 ${
          scrolled ? 'opacity-0 pointer-events-none' : 'opacity-100'
        }`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/logo-green.png" alt="Cular Creative" className="h-7.5 w-auto md:h-12.5" />
      </a>

      <button className="fixed right-5 top-5 z-100 flex h-10 w-23.75 items-center justify-center rounded-full bg-primary font-display text-sm tracking-wide text-cream md:right-8.75 md:top-8.75 md:h-11.25 md:w-27.5">
        MENU
      </button>
    </>
  )
}
