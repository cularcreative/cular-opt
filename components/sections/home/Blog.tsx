export default function Blog() {
  const blogPosts = [
    {
      title: 'Stop gambling your brand equity on sterile AI prompts',
      date: 'Mar 24, 2026',
      excerpt: 'Combine machine speed with creative soul for authentic brand storytelling.',
    },
    {
      title: 'Why structure, not volume, is the foundation of profitable growth',
      date: 'Mar 9, 2026',
      excerpt: 'Strategic consistency beats random content every single time.',
    },
    {
      title: 'Why Bali is the new global HQ for high-stakes content',
      date: 'Jan 26, 2026',
      excerpt: 'Discover why world-class talent and production quality thrive in Bali.',
    },
    {
      title: 'The dark side of UGC',
      date: 'Dec 24, 2025',
      excerpt: 'When authentic marketing can backfire and how to build real trust.',
    },
  ]

  return (
    <section className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 text-text">
            Field <span className="gradient-text">Notes</span>
          </h2>
          <p className="text-text/60 max-w-2xl mx-auto">
            Insights, strategies, and industry trends from our team
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {blogPosts.map((post, idx) => (
            <a
              key={idx}
              href={`/blog/${post.title.toLowerCase().replace(/\s+/g, '-')}`}
              className="group cursor-pointer"
            >
              <div className="p-6 rounded-lg bg-secondary/20 border border-primary/30 group-hover:border-primary/60 transition h-full">
                <p className="text-xs text-primary/60 mb-2">{post.date}</p>
                <h3 className="text-xl font-semibold mb-3 group-hover:text-accent transition leading-tight text-text">
                  {post.title}
                </h3>
                <p className="text-text/60 text-sm mb-4">{post.excerpt}</p>
                <div className="flex items-center gap-2 text-accent text-sm group-hover:translate-x-2 transition">
                  Read More →
                </div>
              </div>
            </a>
          ))}
        </div>

        <div className="text-center">
          <a href="/blog" className="inline-block px-8 py-3 border border-primary text-text rounded-lg font-semibold button-glow hover:bg-primary/10">
            View All Articles →
          </a>
        </div>
      </div>
    </section>
  )
}
