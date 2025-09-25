"use client"

import Link from "next/link"
import { useState } from "react"
import { MenuIcon, XIcon } from "lucide-react"

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
    setIsOpen(false)
  }

  return (
    <nav className="bg-card text-card-foreground shadow-lg fixed w-full top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold text-primary">
          GamingHub
        </Link>
        <div className="hidden md:flex space-x-6">
          <button onClick={() => scrollToSection("hero")} className="hover:text-primary transition-colors">
            Home
          </button>
          <button onClick={() => scrollToSection("games")} className="hover:text-primary transition-colors">
            Games
          </button>
          <button onClick={() => scrollToSection("news")} className="hover:text-primary transition-colors">
            News
          </button>
          <button onClick={() => scrollToSection("cta")} className="hover:text-primary transition-colors">
            Join Us
          </button>
        </div>
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)} className="text-foreground focus:outline-none">
            {isOpen ? <XIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
          </button>
        </div>
      </div>
      {isOpen && (
        <div className="md:hidden bg-card pb-4">
          <div className="flex flex-col items-center space-y-4">
            <button onClick={() => scrollToSection("hero")} className="block hover:text-primary transition-colors">
              Home
            </button>
            <button onClick={() => scrollToSection("games")} className="block hover:text-primary transition-colors">
              Games
            </button>
            <button onClick={() => scrollToSection("news")} className="block hover:text-primary transition-colors">
              News
            </button>
            <button onClick={() => scrollToSection("cta")} className="block hover:text-primary transition-colors">
              Join Us
            </button>
          </div>
        </div>
      )}
    </nav>
  )
}
