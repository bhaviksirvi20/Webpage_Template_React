import { Button } from "./ui/button" // Assuming shadcn/ui button is available

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative h-[60vh] md:h-[80vh] flex items-center justify-center text-center bg-cover bg-center"
      style={{ backgroundImage: "url(/abstract-gaming-bg.jpg)" }}
    >
      <div className="absolute inset-0 bg-black opacity-60"></div>
      <div className="relative z-10 text-foreground p-4 md:p-8 max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-6xl font-bold mb-4 text-balance">Dive into the Next Generation of Gaming</h1>
        <p className="text-lg md:text-xl mb-8 text-pretty">
          Explore the latest titles, breaking news, and in-depth reviews from the world of gaming.
        </p>
        <Button className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3 text-lg rounded-md">
          Explore Games
        </Button>
      </div>
    </section>
  )
}
