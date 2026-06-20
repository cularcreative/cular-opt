'use client'

export default function NewsletterForm() {
  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="flex max-w-xs items-stretch border-b border-cream pt-5"
    >
      <input
        type="email"
        required
        placeholder="Email"
        className="flex-1 bg-transparent text-white placeholder-cream text-sm outline-none"
      />
      <button
        type="submit"
        aria-label="Subscribe"
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-t-md bg-accent text-text"
      >
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
          <path d="M2 21l21-9L2 3v7l15 2-15 2z" />
        </svg>
      </button>
    </form>
  )
}
