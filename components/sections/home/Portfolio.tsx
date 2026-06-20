export default function Portfolio() {
  const portfolioItems = [
    { title: 'Sunset Pilates Bali', tags: ['Brand Identity', 'Social Media', 'Content'] },
    { title: 'Inspiral Studios', tags: ['Graphic Design', 'Branding'] },
    { title: 'Bali Buda', tags: ['Content Creation', 'Social Media'] },
    { title: 'Luna & Sol', tags: ['Branding', 'Web Design'] },
    { title: 'Vifa Holiday', tags: ['Video Production', 'Strategy'] },
    { title: 'Kayu & Co', tags: ['Content', 'Design'] },
  ]

  return (
    <section className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 text-text">
            Our <span className="gradient-text">Portfolio</span>
          </h2>
          <p className="text-text/60 max-w-2xl mx-auto">
            Diverse projects showcasing our expertise in branding, content creation, and digital strategy
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {portfolioItems.map((item, idx) => (
            <a
              key={idx}
              href={`/portfolio/${item.title.toLowerCase().replace(/\s+/g, '-')}`}
              className="group cursor-pointer"
            >
              <div className="aspect-video bg-gradient-to-br from-secondary/30 to-secondary/10 rounded-lg mb-4 border border-primary/30 group-hover:border-primary/60 transition overflow-hidden relative">
                <div className="w-full h-full bg-gradient-to-br from-secondary/20 to-secondary/5 flex items-center justify-center group-hover:from-secondary/30 group-hover:to-secondary/10 transition">
                  <span className="text-4xl opacity-30 group-hover:opacity-50 transition">📸</span>
                </div>
              </div>
              <h3 className="text-lg font-semibold text-text group-hover:text-accent transition">{item.title}</h3>
              <div className="flex flex-wrap gap-2 mt-2">
                {item.tags.map((tag, tagIdx) => (
                  <span key={tagIdx} className="text-xs bg-primary/20 text-text/70 px-3 py-1 rounded-full">
                    {tag}
                  </span>
                ))}
              </div>
            </a>
          ))}
        </div>

        <div className="text-center">
          <a href="/portfolio" className="inline-block px-8 py-3 border border-primary text-text rounded-lg font-semibold button-glow hover:bg-primary/10">
            View All Projects →
          </a>
        </div>
      </div>
    </section>
  )
}
