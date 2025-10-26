'use client'

import { ShoppingBag, Heart, Search, Menu, X, ChevronRight, Star, Truck, Shield, Phone } from 'lucide-react'
import { useState } from 'react'

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [favorites, setFavorites] = useState<number[]>([])

  const categories = [
    { name: 'Kurtas', image: '🪶', items: 125 },
    { name: 'Sarees', image: '👗', items: 89 },
    { name: 'Lehengas', image: '👘', items: 67 },
    { name: 'Sherwanis', image: '🥻', items: 45 },
  ]

  const products = [
    { id: 1, name: 'Elegant Silk Kurta', price: 2499, rating: 4.8, reviews: 234, category: 'Kurtas' },
    { id: 2, name: 'Handwoven Banarasi Saree', price: 8999, rating: 4.9, reviews: 156, category: 'Sarees' },
    { id: 3, name: 'Designer Lehenga Set', price: 12999, rating: 4.7, reviews: 89, category: 'Lehengas' },
    { id: 4, name: 'Royal Sherwani', price: 15999, rating: 4.9, reviews: 67, category: 'Sherwanis' },
    { id: 5, name: 'Cotton Kurta Set', price: 1899, rating: 4.6, reviews: 345, category: 'Kurtas' },
    { id: 6, name: 'Chiffon Party Saree', price: 3499, rating: 4.8, reviews: 198, category: 'Sarees' },
    { id: 7, name: 'Bridal Lehenga Collection', price: 24999, rating: 5.0, reviews: 45, category: 'Lehengas' },
    { id: 8, name: 'Classic Sherwani', price: 9999, rating: 4.7, reviews: 112, category: 'Sherwanis' },
  ]

  const toggleFavorite = (id: number) => {
    setFavorites(prev =>
      prev.includes(id) ? prev.filter(fav => fav !== id) : [...prev, id]
    )
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-cream-50/95 backdrop-blur-sm border-b border-brown-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <div className="flex-shrink-0">
              <h1 className="text-3xl font-display font-bold text-brown-800">Mumbai ka maal</h1>
              <p className="text-xs text-brown-600 tracking-wider">AUTHENTIC INDIAN FASHION</p>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-8">
              <a href="#" className="text-brown-700 hover:text-brown-900 font-medium transition-colors">New Arrivals</a>
              <a href="#" className="text-brown-700 hover:text-brown-900 font-medium transition-colors">Collections</a>
              <a href="#" className="text-brown-700 hover:text-brown-900 font-medium transition-colors">Sale</a>
              <a href="#" className="text-brown-700 hover:text-brown-900 font-medium transition-colors">About</a>
            </nav>

            {/* Icons */}
            <div className="flex items-center space-x-6">
              <button className="text-brown-700 hover:text-brown-900 transition-colors">
                <Search className="w-5 h-5" />
              </button>
              <button className="text-brown-700 hover:text-brown-900 transition-colors relative">
                <Heart className="w-5 h-5" />
                {favorites.length > 0 && (
                  <span className="absolute -top-2 -right-2 bg-brown-700 text-cream-50 text-xs w-5 h-5 rounded-full flex items-center justify-center">
                    {favorites.length}
                  </span>
                )}
              </button>
              <button className="text-brown-700 hover:text-brown-900 transition-colors">
                <ShoppingBag className="w-5 h-5" />
              </button>
              <button
                className="md:hidden text-brown-700"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-brown-200 bg-cream-50">
            <nav className="px-4 py-4 space-y-3">
              <a href="#" className="block text-brown-700 hover:text-brown-900 font-medium">New Arrivals</a>
              <a href="#" className="block text-brown-700 hover:text-brown-900 font-medium">Collections</a>
              <a href="#" className="block text-brown-700 hover:text-brown-900 font-medium">Sale</a>
              <a href="#" className="block text-brown-700 hover:text-brown-900 font-medium">About</a>
            </nav>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-cream-100 via-cream-200 to-brown-100 py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h2 className="text-5xl md:text-7xl font-display font-bold text-brown-900 mb-6">
              Timeless Elegance
            </h2>
            <p className="text-xl md:text-2xl text-brown-700 mb-8">
              Discover the finest collection of traditional and contemporary Indian fashion.
              Each piece tells a story of craftsmanship and heritage.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-brown-700 text-cream-50 px-8 py-4 rounded-lg font-semibold hover:bg-brown-800 transition-colors flex items-center justify-center gap-2">
                Shop Collection <ChevronRight className="w-5 h-5" />
              </button>
              <button className="border-2 border-brown-700 text-brown-700 px-8 py-4 rounded-lg font-semibold hover:bg-brown-700 hover:text-cream-50 transition-colors">
                New Arrivals
              </button>
            </div>
          </div>
        </div>
        {/* Decorative Pattern */}
        <div className="absolute bottom-0 right-0 w-64 h-64 opacity-10">
          <svg viewBox="0 0 200 200" className="w-full h-full">
            <pattern id="pattern" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
              <circle cx="20" cy="20" r="2" fill="currentColor" className="text-brown-700" />
            </pattern>
            <rect x="0" y="0" width="200" height="200" fill="url(#pattern)" />
          </svg>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 bg-cream-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-display font-bold text-brown-900 mb-4">Shop by Category</h2>
            <p className="text-brown-700 text-lg">Explore our curated collections</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {categories.map((category) => (
              <div
                key={category.name}
                className="bg-gradient-to-br from-cream-100 to-cream-200 rounded-2xl p-8 text-center hover:shadow-xl transition-all duration-300 cursor-pointer group border border-brown-100"
              >
                <div className="text-6xl mb-4 group-hover:scale-110 transition-transform">{category.image}</div>
                <h3 className="text-xl font-display font-semibold text-brown-900 mb-2">{category.name}</h3>
                <p className="text-brown-600 text-sm">{category.items} items</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-gradient-to-b from-cream-50 to-cream-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-display font-bold text-brown-900 mb-4">Featured Collection</h2>
            <p className="text-brown-700 text-lg">Handpicked pieces just for you</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.map((product) => (
              <div
                key={product.id}
                className="bg-cream-50 rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-300 border border-brown-100 group"
              >
                <div className="relative bg-gradient-to-br from-brown-200 to-cream-300 h-64 flex items-center justify-center">
                  <div className="text-7xl opacity-50 group-hover:scale-110 transition-transform">
                    {categories.find(c => c.name === product.category)?.image}
                  </div>
                  <button
                    onClick={() => toggleFavorite(product.id)}
                    className="absolute top-4 right-4 bg-cream-50/90 p-2 rounded-full hover:bg-cream-50 transition-colors"
                  >
                    <Heart
                      className={`w-5 h-5 ${favorites.includes(product.id) ? 'fill-brown-700 text-brown-700' : 'text-brown-700'}`}
                    />
                  </button>
                  <div className="absolute top-4 left-4 bg-brown-700 text-cream-50 px-3 py-1 rounded-full text-sm font-semibold">
                    New
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-brown-600 text-sm mb-2">{product.category}</p>
                  <h3 className="text-lg font-display font-semibold text-brown-900 mb-2">{product.name}</h3>
                  <div className="flex items-center gap-2 mb-3">
                    <div className="flex items-center">
                      <Star className="w-4 h-4 fill-brown-700 text-brown-700" />
                      <span className="text-sm text-brown-700 ml-1 font-semibold">{product.rating}</span>
                    </div>
                    <span className="text-sm text-brown-600">({product.reviews})</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <p className="text-2xl font-bold text-brown-900">₹{product.price.toLocaleString()}</p>
                    <button className="bg-brown-700 text-cream-50 px-4 py-2 rounded-lg text-sm font-semibold hover:bg-brown-800 transition-colors">
                      Add to Bag
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <button className="border-2 border-brown-700 text-brown-700 px-8 py-3 rounded-lg font-semibold hover:bg-brown-700 hover:text-cream-50 transition-colors">
              View All Products
            </button>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-brown-700 text-cream-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-cream-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Truck className="w-8 h-8 text-brown-700" />
              </div>
              <h3 className="text-xl font-display font-semibold mb-2">Free Shipping</h3>
              <p className="text-cream-200">On orders above ₹999</p>
            </div>
            <div className="text-center">
              <div className="bg-cream-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-brown-700" />
              </div>
              <h3 className="text-xl font-display font-semibold mb-2">Secure Payment</h3>
              <p className="text-cream-200">100% secure transactions</p>
            </div>
            <div className="text-center">
              <div className="bg-cream-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="w-8 h-8 text-brown-700" />
              </div>
              <h3 className="text-xl font-display font-semibold mb-2">24/7 Support</h3>
              <p className="text-cream-200">Dedicated customer service</p>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-16 bg-gradient-to-br from-cream-100 to-brown-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-display font-bold text-brown-900 mb-4">Stay Updated</h2>
          <p className="text-brown-700 text-lg mb-8">Subscribe to receive exclusive offers and new collection updates</p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-4 rounded-lg border-2 border-brown-200 focus:border-brown-700 focus:outline-none bg-cream-50 text-brown-900"
            />
            <button className="bg-brown-700 text-cream-50 px-8 py-4 rounded-lg font-semibold hover:bg-brown-800 transition-colors">
              Subscribe
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-brown-900 text-cream-100 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-2xl font-display font-bold text-cream-50 mb-4">Mumbai ka maal</h3>
              <p className="text-cream-300 text-sm">Authentic Indian fashion with a modern touch</p>
            </div>
            <div>
              <h4 className="font-semibold text-cream-50 mb-4">Shop</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="text-cream-300 hover:text-cream-50 transition-colors">New Arrivals</a></li>
                <li><a href="#" className="text-cream-300 hover:text-cream-50 transition-colors">Best Sellers</a></li>
                <li><a href="#" className="text-cream-300 hover:text-cream-50 transition-colors">Sale</a></li>
                <li><a href="#" className="text-cream-300 hover:text-cream-50 transition-colors">Collections</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-cream-50 mb-4">Support</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="text-cream-300 hover:text-cream-50 transition-colors">Contact Us</a></li>
                <li><a href="#" className="text-cream-300 hover:text-cream-50 transition-colors">Shipping Info</a></li>
                <li><a href="#" className="text-cream-300 hover:text-cream-50 transition-colors">Returns</a></li>
                <li><a href="#" className="text-cream-300 hover:text-cream-50 transition-colors">Size Guide</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-cream-50 mb-4">Company</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="text-cream-300 hover:text-cream-50 transition-colors">About Us</a></li>
                <li><a href="#" className="text-cream-300 hover:text-cream-50 transition-colors">Careers</a></li>
                <li><a href="#" className="text-cream-300 hover:text-cream-50 transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="text-cream-300 hover:text-cream-50 transition-colors">Terms of Service</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-brown-800 pt-8 text-center text-cream-400 text-sm">
            <p>&copy; 2025 Mumbai ka maal. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
