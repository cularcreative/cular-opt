export default function Testimonials() {
  const testimonials = [
    { name: 'Ananda', company: 'Bali Buda', text: 'Exceptional work and creative direction.' },
    { name: 'Yovi', company: 'Luna & Sol', text: 'They transformed our brand presence completely.' },
    { name: 'Shenoa', company: 'Supatra Spa', text: 'Professional, on-time, and very responsive.' },
    { name: 'Bobby', company: 'Vifa Holiday', text: 'Best digital partner we could ask for.' },
    { name: 'Bryan', company: 'Inspiral Studios', text: 'Creative excellence and strategic thinking.' },
    { name: 'Ira', company: 'Kayu & Co', text: 'Highly recommend for any brand project.' },
  ]

  return (
    <section className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 text-text">
            What Our <span className="gradient-text">Clients Say</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, idx) => (
            <div
              key={idx}
              className="p-6 rounded-lg bg-secondary/20 border border-primary/30 hover:border-primary/60 transition"
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 rounded-full bg-accent/30 flex items-center justify-center text-accent text-lg font-bold">
                  {testimonial.name[0]}
                </div>
                <div>
                  <p className="font-semibold text-text">{testimonial.name}</p>
                  <p className="text-xs text-text/60">{testimonial.company}</p>
                </div>
              </div>
              <p className="text-text/70 text-sm italic">"{testimonial.text}"</p>
              <div className="flex gap-1 mt-4">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-accent">★</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
