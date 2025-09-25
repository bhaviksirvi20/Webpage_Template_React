import Image from "next/image"
import Link from "next/link"

export function LatestNews() {
  const newsItems = [
    {
      id: 1,
      title: "New Game Release: Galactic Odyssey",
      description: "Explore the vast universe in our latest sci-fi adventure game.",
      image: "/news-galactic-odyssey.jpg",
      link: "#",
    },
    {
      id: 2,
      title: "Patch Notes: Apex Legends Season 20",
      description: "Read about all the new changes and updates in the latest Apex Legends season.",
      image: "/news-apex-legends.jpg",
      link: "#",
    },
    {
      id: 3,
      title: "Esports Tournament: Dota 2 International",
      description: "Catch up on the highlights and results from the biggest Dota 2 tournament of the year.",
      image: "/news-dota2-international.jpg",
      link: "#",
    },
  ]

  return (
    <section id="news" className="py-16 bg-background text-foreground">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-12 text-primary">Latest News</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {newsItems.map((item) => (
            <div key={item.id} className="bg-card rounded-lg shadow-lg overflow-hidden">
              <Image
                src={item.image || "/placeholder.svg"}
                alt={item.title}
                width={500}
                height={300}
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2 text-primary">{item.title}</h3>
                <p className="text-muted-foreground mb-4">{item.description}</p>
                <Link href={item.link} className="text-accent hover:underline">
                  Read More
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
