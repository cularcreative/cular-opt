import ScrollIndicator from '@/components/ui/ScrollIndicator'

export default function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      <video
        className="absolute inset-0 hidden h-full w-full object-cover lg:block"
        src="/videos/hero-landscape.webm"
        autoPlay
        muted
        loop
        playsInline
      />
      <video
        className="absolute inset-0 h-full w-full object-cover lg:hidden"
        src="/videos/hero-vertical.webm"
        autoPlay
        muted
        loop
        playsInline
      />

      <ScrollIndicator />
    </section>
  )
}
