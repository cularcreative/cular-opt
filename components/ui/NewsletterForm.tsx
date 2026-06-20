'use client'

export default function NewsletterForm() {
  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="flex items-center gap-2 border-b border-white/40 pb-1 max-w-xs"
    >
      <input
        type="email"
        required
        placeholder="Email"
        className="flex-1 bg-transparent text-white placeholder-white/60 text-sm outline-none"
      />
      <button
        type="submit"
        aria-label="Subscribe"
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-accent text-text"
      >
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
          <path d="M2 21l21-9L2 3v7l15 2-15 2z" />
        </svg>
      </button>
    </form>
  )
}
