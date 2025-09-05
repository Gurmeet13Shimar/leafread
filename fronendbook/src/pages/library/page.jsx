import { useMemo, useState } from "react"
import { Navigation } from "../../components/Navigation"
import { Button } from "../../components/ui/Button"
import { Card, CardContent } from "../../components/ui/Card"
import { Input } from "../../components/ui/Input"

export default function LibraryPage() {
  const [query, setQuery] = useState("")
  const books = [
    {
      id: 1,
      title: "The Midnight Library",
      author: "Matt Haig",
      rating: 4.8,
      genre: "Fiction",
      price: "Free",
      cover: "/midnight-library-cover.png",
      description: "A magical story about life's infinite possibilities.",
    },
    {
      id: 2,
      title: "Atomic Habits",
      author: "James Clear",
      rating: 4.9,
      genre: "Self-Help",
      price: "$12.99",
      cover: "/atomic-habits-cover.png",
      description: "Transform your life with tiny changes in behavior.",
    },
    {
      id: 3,
      title: "The Seven Husbands of Evelyn Hugo",
      author: "Taylor Jenkins Reid",
      rating: 4.7,
      genre: "Romance",
      price: "$9.99",
      cover: "/book-cover-seven-husbands-evelyn-hugo.png",
      description: "A captivating story of love, ambition, and secrets.",
    },
    {
      id: 4,
      title: "Dune",
      author: "Frank Herbert",
      rating: 4.6,
      genre: "Science Fiction",
      price: "$14.99",
      cover: "/book-cover-dune-frank-herbert.png",
      description: "Epic science fiction masterpiece set on the desert planet Arrakis.",
    },
    {
      id: 5,
      title: "The Silent Patient",
      author: "Alex Michaelides",
      rating: 4.5,
      genre: "Mystery",
      price: "Free",
      cover: "/book-cover-silent-patient.jpg",
      description: "A psychological thriller about a woman who refuses to speak.",
    },
    {
      id: 6,
      title: "Educated",
      author: "Tara Westover",
      rating: 4.8,
      genre: "Biography",
      price: "$11.99",
      cover: "/professional-woman-ceo.png",
      description: "A powerful memoir about education and family.",
    },
  ]

  const visibleBooks = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return books
    return books.filter((b) =>
      [b.title, b.author, b.genre].some((v) => String(v).toLowerCase().includes(q)),
    )
  }, [books, query])

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Library</h1>
          <p className="text-muted-foreground">Discover your next favorite book from our collection</p>
        </div>

        {/* Search and Filters */}
        <div className="mb-8 space-y-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Input
                placeholder="Search books, authors, genres..."
                className="bg-background"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Search books"
              />
            </div>
            <div className="flex gap-2" />
          </div>

          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">Showing {visibleBooks.length} books</p>
            <div className="flex items-center gap-2" />
          </div>
        </div>

        {/* Books Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {visibleBooks.map((book) => (
            <Card key={book.id} className="group hover:shadow-lg transition-all duration-300 cursor-pointer">
              <CardContent className="p-0">
                <div className="relative">
                  <img
                    src={book.cover || "/placeholder.svg"}
                    alt={book.title}
                    className="w-full h-64 object-cover rounded-t-lg group-hover:scale-105 transition-transform duration-300"
                  />
                  <Button size="sm" variant="secondary" className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">♥</Button>
                </div>

                <div className="p-4">
                  <div className="flex items-start justify-between mb-2">
                    <Badge variant="secondary" className="text-xs">
                      {book.genre}
                    </Badge>
                    <span className="font-semibold text-primary text-sm">{book.price}</span>
                  </div>

                  <h3 className="font-semibold text-foreground mb-1 group-hover:text-primary transition-colors line-clamp-2">
                    {book.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-2">by {book.author}</p>

                  <div className="flex items-center space-x-2 mb-3"><span className="text-sm font-medium">⭐ {book.rating}</span></div>

                  <p className="text-xs text-muted-foreground mb-4 line-clamp-2">{book.description}</p>

                  <div className="flex gap-2">
                    <Button size="sm" className="flex-1">Read</Button>
                    <Button size="sm" variant="outline">Preview</Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Load More */}
        <div className="text-center mt-12">
          <Button variant="outline" size="lg">
            Load More Books
          </Button>
        </div>
      </div>
    </div>
  )
}
