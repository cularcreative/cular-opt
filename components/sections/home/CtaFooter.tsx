export default function CtaFooter() {
  return (
    <section className="py-24 relative text-center">
      <div className="max-w-3xl mx-auto px-4">
        <h2 className="text-4xl font-bold mb-6 text-text">
          Ready to work with us?
        </h2>
        <p className="text-text/60 mb-8 text-lg">
          Let's discuss your next big project and bring your vision to life.
        </p>
        <a
          href="/contact"
          className="inline-block px-12 py-4 bg-accent text-text rounded-lg font-semibold button-glow hover:bg-accent/90"
        >
          Start Our Partnership Here
        </a>
      </div>
    </section>
  )
}
