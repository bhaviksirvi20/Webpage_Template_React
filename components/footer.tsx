import Link from "next/link"

export function Footer() {
  return (
    <footer className="bg-card text-card-foreground py-8 mt-auto">
      <div className="container mx-auto px-4 text-center">
        <div className="flex flex-col md:flex-row justify-center items-center space-y-4 md:space-y-0 md:space-x-8 mb-6">
          <Link href="/privacy" className="hover:text-primary transition-colors">
            Privacy Policy
          </Link>
          <Link href="/terms" className="hover:text-primary transition-colors">
            Terms of Service
          </Link>
          <Link href="/sitemap" className="hover:text-primary transition-colors">
            Sitemap
          </Link>
        </div>
        <p className="text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} GamingHub. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
