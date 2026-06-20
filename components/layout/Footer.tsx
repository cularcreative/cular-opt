import NewsletterForm from '@/components/ui/NewsletterForm'

const columns = [
  { title: 'Our Services', text: 'Dig into our full suite of Digital Marketing Services.' },
  { title: 'Our Portfolio', text: "A showcase of Cular's boldest projects." },
  { title: 'Our Team', text: "We're more than an agency – We're a family that knows how to balance hard work with fun!" },
]

const socials = [
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/cularcreative/',
    viewBox: '0 0 448 512',
    path: 'M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z',
  },
  {
    name: 'Facebook',
    href: 'https://www.facebook.com/cularcreative/',
    viewBox: '0 0 320 512',
    path: 'M279.14 288l14.22-92.66h-88.91v-60.13c0-25.35 12.42-50.06 52.24-50.06h40.42V6.26S260.43 0 225.36 0c-73.22 0-121.08 44.38-121.08 124.72v70.62H22.89V288h81.39v224h100.17V288z',
  },
  {
    name: 'Linkedin',
    href: 'https://www.linkedin.com/company/cular-creative/',
    viewBox: '0 0 448 512',
    path: 'M100.28 448H7.4V148.9h92.88zM53.79 108.1C24.09 108.1 0 83.5 0 53.8a53.79 53.79 0 0 1 107.58 0c0 29.7-24.1 54.3-53.79 54.3zM447.9 448h-92.68V302.4c0-34.7-.7-79.2-48.29-79.2-48.29 0-55.69 37.7-55.69 76.7V448h-92.78V148.9h89.08v40.8h1.3c12.4-23.5 42.69-48.3 87.88-48.3 94 0 111.28 61.9 111.28 142.3V448z',
  },
]

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-linear-to-t from-primary to-secondary text-white">
      <div className="max-w-7xl mx-auto px-5 py-10 md:px-20 md:pt-40 md:pb-4">
        <div className="flex flex-col gap-10 border-b border-secondary pb-10 lg:flex-row lg:gap-16">
          <div className="lg:w-1/5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/logo-white.png" alt="Cular Creative" className="mb-4 h-auto w-2/3" />
            <p className="text-sm text-cream">Your Brand's Marketing Team</p>
          </div>

          <div className="grid flex-1 grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {columns.map((col) => (
              <div key={col.title}>
                <h3 className="font-display text-xl font-bold mb-3">{col.title}</h3>
                <p className="text-sm text-cream">{col.text}</p>
              </div>
            ))}

            <div>
              <p className="text-sm text-cream mb-4">
                Curious about our world? Join our newsletter for exclusive content, special offers, and a dose of inspiration.
              </p>
              <NewsletterForm />
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center gap-6 py-10 sm:flex-row sm:justify-between">
          <div className="flex gap-6 font-display text-sm font-medium">
            <a href="/privacy" className="hover:text-cream transition">Privacy & Terms</a>
            <a href="/faq" className="hover:text-cream transition">Frequently Asked Questions</a>
          </div>

          <div className="flex items-center gap-3 font-display text-sm">
            <span>Follow Us:</span>
            {socials.map((s) => (
              <a key={s.name} href={s.href} className="flex items-center gap-1.5 tracking-wide hover:text-cream transition">
                <svg viewBox={s.viewBox} fill="currentColor" className="h-3.5 w-3.5">
                  <path d={s.path} />
                </svg>
                {s.name}
              </a>
            ))}
          </div>
        </div>

        <p className="text-center font-display text-xs">
          COPYRIGHT © {new Date().getFullYear()} CULAR CREATIVE
        </p>
      </div>
    </footer>
  )
}
