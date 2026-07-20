import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { CartProvider } from './context/CartContext'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'

// Landing page sections
import HeroSection from './components/sections/HeroSection'
import TrustBar from './components/sections/TrustBar'
import ValueProposition from './components/sections/ValueProposition'
import BestSellers from './components/sections/BestSellers'
import SocialProof from './components/sections/SocialProof'
import ClosingCTA from './components/sections/ClosingCTA'

// Pages
import ShopPage from './pages/ShopPage'
import ProductDetailPage from './pages/ProductDetailPage'
import CartPage from './pages/CartPage'
import CheckoutPage from './pages/CheckoutPage'
import OrderSuccessPage from './pages/OrderSuccessPage'
import InfoPage from './pages/InfoPage'
import CollectionPage from './pages/CollectionPage'

// ─── Scroll To Top on Navigation & Refresh ────────────────────────────────────
function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual'
    }
    window.scrollTo(0, 0)
  }, [pathname])

  return null
}

// ─── Landing Page ─────────────────────────────────────────────────────────────
function LandingPage() {
  return (
    <main id="main-content">
      <HeroSection />
      <TrustBar />
      <BestSellers />
      <ValueProposition />

      <SocialProof />
      <ClosingCTA />
    </main>
  )
}

// ─── App ──────────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <CartProvider>
      <ScrollToTop />
      <Navbar />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/shop" element={<ShopPage />} />
        <Route path="/product/:id" element={<ProductDetailPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/order-success" element={<OrderSuccessPage />} />
        <Route path="/collections/:categoryId" element={<CollectionPage />} />
        <Route path="/info/:slug" element={<InfoPage />} />
        {/* Catch-all: redirect to home */}
        <Route path="*" element={<LandingPage />} />
      </Routes>
      <Footer />
    </CartProvider>
  )
}
