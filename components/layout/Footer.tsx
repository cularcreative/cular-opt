import NewsletterForm from '@/components/ui/NewsletterForm'

const columns = [
  { title: 'Our Services', text: 'Dig into our full suite of Digital Marketing Services.' },
  { title: 'Our Portfolio', text: "A showcase of Cular's boldest projects." },
  { title: 'Our Team', text: "We're more than an agency – We're a family that knows how to balance hard work with fun!" },
]

export default function Footer() {
  return (
    <footer className="relative bg-gradient-to-br from-primary to-secondary text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-10">
          <div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://cularcreative.com/wp-content/uploads/2024/06/Full-Logo-1024x250.png"
              alt="Cular Creative"
              className="h-12 w-auto mb-4"
            />
            <p className="text-sm text-white/80">Your Brand's Marketing Team</p>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="font-display text-xl mb-3">{col.title}</h3>
              <p className="text-sm text-white/80">{col.text}</p>
            </div>
          ))}

          <div>
            <p className="text-sm text-white/80 mb-4">
              Curious about our world? Join our newsletter for exclusive content, special offers, and a dose of inspiration.
            </p>
            <NewsletterForm />
          </div>
        </div>

        <div className="border-t border-white/20 mt-16 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex gap-6 text-sm text-white/80">
            <a href="/privacy" className="hover:text-white transition">Privacy & Terms</a>
            <a href="/faq" className="hover:text-white transition">Frequently Asked Questions</a>
          </div>

          <div className="flex items-center gap-4 text-sm text-white/80">
            <span>Follow Us:</span>
            <a href="#" aria-label="Instagram" className="hover:text-white transition">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
              </svg>
            </a>
            <a href="#" aria-label="Facebook" className="hover:text-white transition">
              <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
                <path d="M22 12a10 10 0 1 0-11.5 9.95v-7.05H8v-2.9h2.5V9.8c0-2.47 1.47-3.84 3.72-3.84 1.08 0 2.21.19 2.21.19v2.43h-1.24c-1.23 0-1.61.76-1.61 1.55v1.87h2.74l-.44 2.9h-2.3v7.05A10 10 0 0 0 22 12z" />
              </svg>
            </a>
            <a href="#" aria-label="LinkedIn" className="hover:text-white transition">
              <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14zM8.34 9.5H5.67v9h2.67v-9zM7 8.3a1.55 1.55 0 1 0 0-3.1 1.55 1.55 0 0 0 0 3.1zM18.5 18.5v-5.1c0-2.73-1.46-4-3.41-4-1.57 0-2.27.86-2.66 1.47v-1.27h-2.66c.04.86 0 9.1 0 9.1h2.66v-5.08c0-.27.02-.55.1-.74.22-.55.73-1.13 1.58-1.13 1.12 0 1.57.85 1.57 2.1v4.85h2.82z" />
              </svg>
            </a>
          </div>
        </div>

        <p className="text-center text-xs text-white/70 mt-8">
          COPYRIGHT © {new Date().getFullYear()} CULAR CREATIVE
        </p>
      </div>
    </footer>
  )
}
