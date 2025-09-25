import { Button } from "@/components/ui/button"
import Image from "next/image"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card" // Assuming shadcn/ui card is available

const games = [
  {
    id: 1,
    title: "Cyberpunk 2077",
    genre: "RPG, Action",
    image: "/cyberpunk-2077-inspired-cover.png",
  },
  {
    id: 2,
    title: "Elden Ring",
    genre: "Action RPG",
    image: "/generic-fantasy-game-cover.png",
  },
  {
    id: 3,
    title: "Valorant",
    genre: "FPS, Tactical",
    image: "/valorant-game-cover.png",
  },
  {
    id: 4,
    title: "The Witcher 3",
    genre: "RPG, Open World",
    image: "/witcher-3-cover.jpg",
  },
  {
    id: 5,
    title: "Red Dead Redemption 2",
    genre: "Action-Adventure",
    image: "/red-dead-redemption-2-cover.jpg",
  },
  {
    id: 6,
    title: "God of War Ragnarök",
    genre: "Action-Adventure",
    image: "/god-of-war-ragnarok-cover.jpg",
  },
  {
    id: 7,
    title: "Horizon Forbidden West",
    genre: "Action RPG",
    image: "/horizon-forbidden-west-cover.jpg",
  },
  {
    id: 8,
    title: "Starfield",
    genre: "RPG, Sci-Fi",
    image: "/starfield-cover.jpg",
  },
]

export function FeaturedGames() {
  return (
    <section id="games" className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-primary">Featured Games</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {games.map((game) => (
            <Card key={game.id} className="bg-card border-border rounded-lg overflow-hidden shadow-lg">
              <Image
                src={game.image || "/placeholder.svg"}
                alt={game.title}
                width={600}
                height={400}
                className="w-full h-48 object-cover"
              />
              <CardHeader>
                <CardTitle className="text-xl font-semibold text-foreground">{game.title}</CardTitle>
                <CardDescription className="text-muted-foreground">{game.genre}</CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="secondary" className="w-full">
                  View Details
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
