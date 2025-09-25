import Link from "next/link"

export function CallToAction() {
  return (
    <section id="cta" className="py-20 bg-primary text-primary-foreground text-center">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold mb-4">Join Our Gaming Community!</h2>
        <p className="text-lg mb-8">Stay updated with the latest news, game releases, and exclusive content.</p>
        <Link
          href="#"
          className="inline-block bg-accent text-accent-foreground hover:bg-accent/90 font-semibold py-3 px-8 rounded-full transition-colors"
        >
          Sign Up Now
        </Link>
      </div>
    </section>
  )
}
