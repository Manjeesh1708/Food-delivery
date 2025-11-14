import { useMemo, useState } from 'react'
import './App.css'
import {
  categoryCollections,
  cuisines,
  filters,
  heroHighlights,
  restaurants as restaurantData,
} from './data/content'
import CartPanel from './components/CartPanel'
import CategoriesSection from './components/CategoriesSection'
import ChipFilters from './components/ChipFilters'
import CTASection from './components/CTASection'
import Hero from './components/Hero'
import MenuShowcase from './components/MenuShowcase'
import RestaurantGrid from './components/RestaurantGrid'
import SearchPanel from './components/SearchPanel'

function App() {
  const [searchTerm, setSearchTerm] = useState('')
  const [cartItems, setCartItems] = useState([])

  const visibleRestaurants = useMemo(() => {
    const query = searchTerm.trim().toLowerCase()
    if (!query) return restaurantData
    return restaurantData.filter((restaurant) => {
      const source = `${restaurant.name} ${restaurant.cuisine} ${restaurant.offer} ${restaurant.signatureDishes.join(' ')}`.toLowerCase()
      return source.includes(query)
    })
  }, [searchTerm])

  const cartTotal = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cartItems],
  )

  const handleAddToCart = (item) => {
    setCartItems((prev) => {
      const existing = prev.find((cartItem) => cartItem.id === item.id)
      if (existing) {
        return prev.map((cartItem) =>
          cartItem.id === item.id
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem,
        )
      }
      return [...prev, { ...item, quantity: 1 }]
    })
  }

  const handleQuantityChange = (id, delta) => {
    setCartItems((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, quantity: item.quantity + delta } : item))
        .filter((item) => item.quantity > 0),
    )
  }

  return (
    <div className="app-shell">
      <Hero highlights={heroHighlights} />

      <main>
        <SearchPanel value={searchTerm} onChange={setSearchTerm} />

        <ChipFilters filters={filters} />

        <CategoriesSection cuisines={cuisines} />

        <MenuShowcase collections={categoryCollections} onAdd={handleAddToCart} />

        <RestaurantGrid restaurants={visibleRestaurants} />

        <CTASection />

        <CartPanel items={cartItems} subtotal={cartTotal} onQuantityChange={handleQuantityChange} />
      </main>
    </div>
  )
}

export default App
