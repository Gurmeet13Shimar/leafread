import { useState } from "react"
import { Link } from "react-router-dom"
import { Button } from "./ui/Button"
import { Input } from "./ui/Input"

export function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <nav className="bg-card border-b border-border sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <span className="text-xl font-bold text-foreground">BookVerse</span>
          </Link>

          {/* search bar  */}
          <div className="hidden md:flex flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <Input placeholder="Search books, authors, genres..." className="bg-background" />
            </div>
          </div>

          {/* navigation bar */}
          <div className="hidden md:flex items-center space-x-4">
            <Link to="/library">
              <Button variant="ghost" size="sm" className="text-foreground hover:text-primary">
                Library
              </Button>
            </Link>
            <Link to="/favourites">
              <Button variant="ghost" size="sm" className="text-foreground hover:text-primary">
                Favourites
              </Button>
            </Link>
            <Link to="/about">
              <Button variant="ghost" size="sm" className="text-foreground hover:text-primary">
                About
              </Button>
            </Link>
            <Link to="/login">
              <Button variant="outline" size="sm">
                Login
              </Button>
            </Link>
          </div>

          <Button variant="ghost" size="sm" className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? "Close" : "Menu"}
          </Button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-border">
            <div className="space-y-3">
              <div className="relative">
                <Input placeholder="Search books..." className="bg-background" />
              </div>
              <Link to="/library" className="block">
                <Button variant="ghost" className="w-full justify-start">
                  Library
                </Button>
              </Link>
              <Link to="/favourites" className="block">
                <Button variant="ghost" className="w-full justify-start">
                  Favourites
                </Button>
              </Link>
              <Link to="/about" className="block">
                <Button variant="ghost" className="w-full justify-start">
                  About
                </Button>
              </Link>
              <Link to="/login" className="block">
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  Login
                </Button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
