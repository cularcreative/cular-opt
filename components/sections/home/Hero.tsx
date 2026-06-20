import ScrollIndicator from '@/components/ui/ScrollIndicator'

export default function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      <video
        className="absolute inset-0 h-full w-full object-cover"
        src="https://cularcreative.com/wp-content/uploads/2026/02/Cular-Website-Showreel-Land_1-1-1.webm"
        autoPlay
        muted
        loop
        playsInline
      />

      <ScrollIndicator />
    </section>
  )
}
