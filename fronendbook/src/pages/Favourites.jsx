import { Navigation } from "../components/Navigation"
import { Link } from "react-router-dom"
import { Button } from "../components/ui/Button"
import { Card, CardContent } from "../components/ui/Card"

export default function FavoritesPage() {
  const favoriteBooks = [
    {
      id: 1,
      title: "The Midnight Library",
      author: "Matt Haig",
      rating: 4.8,
      genre: "Fiction",
      price: "Free",
      cover: "/midnight-library-cover.png",
      progress: 75,
      lastRead: "2 days ago",
    },
    {
      id: 2,
      title: "Atomic Habits",
      author: "James Clear",
      rating: 4.9,
      genre: "Self-Help",
      price: "$12.99",
      cover: "/atomic-habits-cover.png",
      progress: 45,
      lastRead: "1 week ago",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">My Favourites</h1>
          <p className="text-muted-foreground">Your saved books and reading progress</p>
        </div>

        {favoriteBooks.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {favoriteBooks.map((book) => (
              <Card key={book.id} className="group hover:shadow-lg transition-all duration-300">
                <CardContent className="p-6">
                  <div className="flex space-x-4">
                    <img
                      src={book.cover || "/placeholder.svg"}
                      alt={book.title}
                      className="w-20 h-28 object-cover rounded-lg shadow-md group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <span className="text-xs text-muted-foreground">{book.genre}</span>
                        <Button size="sm" variant="ghost" className="text-red-500 hover:text-red-600">♥</Button>
                      </div>

                      <h3 className="font-semibold text-foreground mb-1 group-hover:text-primary transition-colors">
                        {book.title}
                      </h3>
                      <p className="text-sm text-muted-foreground mb-2">by {book.author}</p>

                      <div className="flex items-center space-x-2 mb-3"><span className="text-sm font-medium">⭐ {book.rating}</span></div>

                      <div className="mb-3">
                        <div className="flex items-center justify-between text-xs text-muted-foreground mb-1">
                          <span>Progress</span>
                          <span>{book.progress}%</span>
                        </div>
                        <div className="w-full bg-secondary rounded-full h-2">
                          <div
                            className="bg-primary h-2 rounded-full transition-all duration-300"
                            style={{ width: `${book.progress}%` }}
                          />
                        </div>
                        <p className="text-xs text-muted-foreground mt-1">Last read {book.lastRead}</p>
                      </div>

                      <Button size="sm" className="w-full">Continue Reading</Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="h-16 w-16 mx-auto mb-4 text-muted-foreground">📖</div>
            <h2 className="text-2xl font-semibold text-foreground mb-2">No favorites yet</h2>
            <p className="text-muted-foreground mb-6">Start adding books to your favorites to see them here</p>
            <Link to="/library" className="inline-flex h-10 px-4 items-center justify-center rounded-md bg-pink-500 text-white hover:bg-pink-600 text-sm font-medium">Browse Library</Link>
          </div>
        )}
      </div>
    </div>
  )
}
