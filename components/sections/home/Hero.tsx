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
      <div className="absolute inset-0 bg-black/20" />

      <div className="relative h-full flex items-center justify-center text-center px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <h1 className="text-5xl sm:text-7xl font-bold mb-6 leading-tight text-white">
            Digital Agency <br />
            <span className="gradient-text">In Bali</span>
          </h1>
          <p className="text-lg text-white/80 max-w-2xl mx-auto mb-10">
            We create stunning brand experiences, content strategies, and digital solutions that drive real business growth. From vision to execution.
          </p>
          <div className="flex justify-center gap-4">
            <button className="px-8 py-3 bg-primary text-white rounded-lg font-semibold button-glow hover:bg-primary/90">
              Start Project
            </button>
            <button className="px-8 py-3 border border-white/60 text-white rounded-lg font-semibold button-glow hover:bg-white/10">
              View Portfolio
            </button>
          </div>
        </div>
      </div>

      <ScrollIndicator />
    </section>
  )
}
