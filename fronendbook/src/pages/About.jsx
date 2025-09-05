import { Navigation } from "../components/Navigation"
import { Card, CardContent } from "../components/ui/Card"
import { Link } from "react-router-dom"

export default function AboutPage() {
  const teamMembers = [
    {
      name: "Sarah Johnson",
      role: "Founder & CEO",
      bio: "Passionate reader with 15+ years in tech, dedicated to making reading accessible to everyone.",
      image: "/professional-woman-ceo.png",
    },
    {
      name: "Michael Chen",
      role: "Head of Product",
      bio: "Former Google engineer who believes in the power of great user experiences and beautiful design.",
      image: "/professional-product-manager.png",
    },
    {
      name: "Emily Rodriguez",
      role: "Lead Designer",
      bio: "Award-winning designer focused on creating intuitive and delightful reading experiences.",
      image: "/professional-woman-designer.png",
    },
  ]

  const values = [
    { title: "Love for Reading", description: "We believe reading transforms lives and opens new worlds of possibility." },
    { title: "Community First", description: "Building a global community of readers who share, discover, and grow together." },
    { title: "Accessibility", description: "Making quality literature accessible to everyone, regardless of location or budget." },
    { title: "Excellence", description: "Committed to delivering the highest quality reading experience possible." },
  ]

  const milestones = [
    { year: "2020", event: "BookVerse founded with a vision to revolutionize digital reading" },
    { year: "2021", event: "Launched with 10,000 books and 1,000 early adopters" },
    { year: "2022", event: "Reached 100,000 registered users and 25,000 books" },
    { year: "2023", event: "Introduced AI-powered recommendations and dark mode" },
    { year: "2024", event: "1M+ users, 50K+ books, and expanding globally" },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/10 via-accent/5 to-secondary/10 py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance">
            About <span className="text-primary">BookVerse</span>
          </h1>
          <p className="text-xl text-muted-foreground mb-8 text-pretty">
            We're on a mission to make reading more accessible, enjoyable, and social for everyone around the world.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-6">Our Story</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  BookVerse was born from a simple belief: everyone deserves access to great books. Founded in 2020 by a
                  team of passionate readers and technologists, we set out to create the ultimate digital reading
                  platform.
                </p>
                <p>
                  What started as a small project has grown into a thriving community of over 1 million readers
                  worldwide. We've partnered with publishers, authors, and libraries to bring you an ever-expanding
                  collection of books across all genres.
                </p>
                <p>
                  Today, BookVerse continues to innovate with features like AI-powered recommendations, social reading
                  features, and accessibility tools that make reading enjoyable for everyone.
                </p>
              </div>
            </div>
            <div className="relative">
              <img
                src="/people-reading-books-in-modern-library.jpg"
                alt="People reading in a modern library"
                className="rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-16 bg-secondary/20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-foreground mb-12 text-center">Our Values</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-all duration-300">
                <CardContent className="p-6">
                  <h3 className="font-semibold text-foreground mb-2">{value.title}</h3>
                  <p className="text-sm text-muted-foreground">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-foreground mb-12 text-center">Meet Our Team</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-all duration-300">
                <CardContent className="p-6">
                  <img
                    src={member.image || "/placeholder.svg"}
                    alt={member.name}
                    className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
                  />
                  <h3 className="font-semibold text-foreground mb-1">{member.name}</h3>
                  <div className="text-xs text-muted-foreground mb-3">{member.role}</div>
                  <p className="text-sm text-muted-foreground">{member.bio}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 bg-secondary/20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-foreground mb-12 text-center">Our Journey</h2>

          <div className="space-y-8">
            {milestones.map((milestone, index) => (
              <div key={index} className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                    <span className="text-primary-foreground font-bold text-sm">{milestone.year}</span>
                  </div>
                </div>
                <div className="flex-1">
                  <Card>
                    <CardContent className="p-4">
                      <p className="text-foreground">{milestone.event}</p>
                    </CardContent>
                  </Card>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl p-8 md:p-12">
            <h2 className="text-3xl font-bold text-foreground mb-6">Our Mission</h2>
            <p className="text-xl text-muted-foreground text-pretty">
              To democratize access to knowledge and stories by creating the world's most intuitive, accessible, and
              community-driven digital reading platform.
            </p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-secondary/20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-foreground mb-12 text-center">BookVerse by the Numbers</h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-primary mb-2">1M+</div>
              <div className="text-muted-foreground">Active Readers</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">50K+</div>
              <div className="text-muted-foreground">Books Available</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">150+</div>
              <div className="text-muted-foreground">Countries Served</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">4.9★</div>
              <div className="text-muted-foreground">User Rating</div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <span className="text-lg font-bold text-foreground">BookVerse</span>
              </div>
              <p className="text-muted-foreground text-sm">
                Your ultimate destination for digital reading. Discover, read, and enjoy books like never before.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-4">Quick Links</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link to="/library" className="hover:text-primary transition-colors">Browse Library</Link></li>
                <li><Link to="/favourites" className="hover:text-primary transition-colors">My Favourites</Link></li>
                <li><Link to="/about" className="hover:text-primary transition-colors">About Us</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-4">Categories</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="/category/fiction" className="hover:text-primary transition-colors">
                    Fiction
                  </a>
                </li>
                <li>
                  <a href="/category/romance" className="hover:text-primary transition-colors">
                    Romance
                  </a>
                </li>
                <li>
                  <a href="/category/mystery" className="hover:text-primary transition-colors">
                    Mystery
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-4">Support</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="/help" className="hover:text-primary transition-colors">
                    Help Center
                  </a>
                </li>
                <li>
                  <a href="/contact" className="hover:text-primary transition-colors">
                    Contact Us
                  </a>
                </li>
                <li>
                  <a href="/privacy" className="hover:text-primary transition-colors">
                    Privacy Policy
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border mt-8 pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2024 BookVerse. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
