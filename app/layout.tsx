import { Montserrat, Playfair_Display } from 'next/font/google'
import './globals.css'

// Luxia Display is a paid font used on the live site for headings/scroll label;
// Playfair Display stands in until the real font files are supplied.
const montserrat = Montserrat({ subsets: ['latin'], variable: '--font-sans', display: 'swap' })
const playfairDisplay = Playfair_Display({ subsets: ['latin'], variable: '--font-display', display: 'swap' })

export const metadata = {
  title: 'Cular Creative — Digital Agency in Bali',
  description: 'Headless Next.js + WordPress CMS for portfolio, blog, and analytics.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${montserrat.variable} ${playfairDisplay.variable}`}>
      <body className="font-sans mesh-gradient">
        {children}
      </body>
    </html>
  );
}
