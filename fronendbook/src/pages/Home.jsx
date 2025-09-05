import { Navigation } from "../components/Navigation"
import { Link } from "react-router-dom"

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/10 via-accent/5 to-secondary/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Your next favourite book is here</h1>
            <p className="text-muted-foreground mb-6">Browse curated collections, save favourites, and enjoy a beautiful reading experience.</p>
            <div className="flex gap-3">
              <Link to="/library" className="inline-flex h-11 px-6 items-center justify-center rounded-md bg-pink-500 text-white hover:bg-pink-600 text-sm font-medium">Explore Library</Link>
              <Link to="/favourites" className="inline-flex h-11 px-6 items-center justify-center rounded-md border border-pink-300 text-pink-700 hover:bg-pink-50 text-sm font-medium">My Favourites</Link>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <img src="/midnight-library-cover.png" alt="The Midnight Library" className="rounded-xl shadow-md aspect-[3/4] object-cover" />
            <img src="/atomic-habits-cover.png" alt="Atomic Habits" className="rounded-xl shadow-md aspect-[3/4] object-cover mt-6" />
            <img src="/book-cover-seven-husbands-evelyn-hugo.jpg" alt="Evelyn Hugo" className="rounded-xl shadow-md aspect-[3/4] object-cover" />
            <img src="/book-cover-silent-patient.jpg" alt="The Silent Patient" className="rounded-xl shadow-md aspect-[3/4] object-cover mt-6" />
          </div>
        </div>
      </section>

      {/* Featured Collections */}
      <section className="py-14">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-6">Featured picks</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[{
              title: "The Midnight Library",
              cover: "/midnight-library-cover.png",
            }, {
              title: "Atomic Habits",
              cover: "/atomic-habits-cover.png",
            }, {
              title: "The Seven Husbands of Evelyn Hugo",
              cover: "/book-cover-seven-husbands-evelyn-hugo.jpg",
            }, {
              title: "The Silent Patient",
              cover: "/book-cover-silent-patient.jpg",
            }].map((b, i) => (
              <div key={i} className="rounded-lg border border-pink-200 bg-white overflow-hidden shadow-sm hover:shadow-md transition">
                <img src={b.cover} alt={b.title} className="w-full aspect-[3/4] object-cover" />
                <div className="p-3">
                  <div className="font-semibold text-foreground line-clamp-2">{b.title}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Community Banner */}
      <section className="py-12 bg-secondary/20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
          <div>
            <h3 className="text-2xl font-bold text-foreground mb-2">Join a community of readers</h3>
            <p className="text-muted-foreground">Save favourites, track progress, and discover hidden gems recommended by readers like you.</p>
          </div>
          <div className="justify-self-end">
            <Link to="/signup" className="inline-flex h-11 px-6 items-center justify-center rounded-md bg-pink-500 text-white hover:bg-pink-600 text-sm font-medium">Create free account</Link>
          </div>
        </div>
      </section>
    </div>
  )
}


