"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { BookOpen, Search, User, Heart, Library, Menu, X, Info } from "lucide-react"

export function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <nav className="bg-card border-b border-border sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <BookOpen className="h-8 w-8 text-primary" />
            <span className="text-xl font-bold text-foreground">BookVerse</span>
          </Link>

          {/* search bar  */}
          <div className="hidden md:flex flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input placeholder="Search books, authors, genres..." className="pl-10 bg-background" />
            </div>
          </div>

          {/* navigation bar */}
          <div className="hidden md:flex items-center space-x-4">
            <Link href="/library">
              <Button variant="ghost" size="sm" className="text-foreground hover:text-primary">
                <Library className="h-4 w-4 mr-2" />
                Library
              </Button>
            </Link>
            <Link href="/favorites">
              <Button variant="ghost" size="sm" className="text-foreground hover:text-primary">
                <Heart className="h-4 w-4 mr-2" />
                Favorites
              </Button>
            </Link>
            <Link href="/about">
              <Button variant="ghost" size="sm" className="text-foreground hover:text-primary">
                <Info className="h-4 w-4 mr-2" />
                About
              </Button>
            </Link>
            <Link href="/login">
              <Button variant="outline" size="sm">
                <User className="h-4 w-4 mr-2" />
                Login
              </Button>
            </Link>
          </div>

          
          <Button variant="ghost" size="sm" className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-border">
            <div className="space-y-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input placeholder="Search books..." className="pl-10 bg-background" />
              </div>
              <Link href="/library" className="block">
                <Button variant="ghost" className="w-full justify-start">
                  <Library className="h-4 w-4 mr-2" />
                  Library
                </Button>
              </Link>
              <Link href="/favorites" className="block">
                <Button variant="ghost" className="w-full justify-start">
                  <Heart className="h-4 w-4 mr-2" />
                  Favorites
                </Button>
              </Link>
              <Link href="/about" className="block">
                <Button variant="ghost" className="w-full justify-start">
                  <Info className="h-4 w-4 mr-2" />
                  About
                </Button>
              </Link>
              <Link href="/login" className="block">
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  <User className="h-4 w-4 mr-2" />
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
