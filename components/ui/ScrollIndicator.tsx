'use client'

import { useEffect, useState } from 'react'

export default function ScrollIndicator() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div
      className="fixed top-0 bottom-0 right-[3px] sm:right-4 z-40 m-auto flex h-fit w-fit flex-col items-center gap-8 transition-opacity duration-500 ease-in-out"
      style={{ opacity: scrolled ? 0 : 1 }}
    >
      <div className="relative h-[65vh] max-h-[87vh] w-[2px] overflow-hidden bg-white/40">
        <div className="absolute inset-0 h-full w-full bg-white animate-scroll-bar" />
      </div>
      <span
        className="font-display text-white text-[0.9rem] sm:text-[1.2rem] font-normal"
        style={{ writingMode: 'vertical-rl' }}
      >
        Scroll Down
      </span>
    </div>
  )
}
