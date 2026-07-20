import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { getImageFilter } from '../utils/colorFilter'

// ─── Empty Cart ───────────────────────────────────────────────────────────────
function EmptyCart({ onShop }) {
  return (
    <div className="flex flex-col items-center gap-6 py-28 text-center">
      <div
        className="w-24 h-24 rounded-full flex items-center justify-center text-4xl animate-float"
        style={{ background: 'rgba(59,130,246,0.08)', border: '1px solid rgba(59,130,246,0.15)' }}
        aria-hidden="true"
      >
        🛒
      </div>
      <div>
        <h2 className="font-heading font-bold text-2xl mb-2" style={{ color: 'var(--color-text)' }}>Your cart is empty</h2>
        <p className="font-body text-sm" style={{ color: 'var(--color-text-muted)' }}>
          You haven't added anything yet. Let's change that.
        </p>
      </div>
      <button onClick={onShop} className="btn-primary">
        Explore Collection
      </button>
    </div>
  )
}

// ─── Cart Item ────────────────────────────────────────────────────────────────
function CartItem({ item, onQtyChange, onRemove }) {
  const { product, color, quantity, key } = item
  const [removing, setRemoving] = useState(false)

  function handleRemove() {
    setRemoving(true)
    setTimeout(() => onRemove(key), 350)
  }

  return (
    <div
      className="glass-card rounded-2xl p-5 flex flex-col sm:flex-row items-start sm:items-center gap-5 transition-all duration-350"
      style={{
        opacity: removing ? 0 : 1,
        transform: removing ? 'translateX(-24px) scale(0.98)' : 'none',
        pointerEvents: removing ? 'none' : undefined,
      }}
    >
      {/* Product image */}
      <div
        className="relative w-20 h-20 flex-shrink-0 rounded-xl flex items-center justify-center overflow-hidden"
        style={{
          background: `radial-gradient(ellipse at 50% 60%, ${product.accentFrom}18 0%, rgba(8,8,10,0) 80%)`,
          border: '1px solid rgba(255,255,255,0.07)',
        }}
        aria-hidden="true"
      >
        {color?.image ? (
          <img
            src={color.image}
            alt={`${product.name}`}
            className="w-full h-full object-contain p-1"
            style={{
              filter: (() => {
                const f = getImageFilter(product.id, color.name)
                return f && f !== 'none'
                  ? `${f} drop-shadow(0 4px 12px ${product.accentFrom}60)`
                  : `drop-shadow(0 4px 12px ${product.accentFrom}60)`
              })(),
            }}
            loading="lazy"
            onError={(e) => { e.currentTarget.style.display = 'none' }}
          />
        ) : (
          <svg viewBox="0 0 120 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-14 h-12">
            <defs>
              <linearGradient id={`cart-grad-${key}`} x1="0" y1="0" x2="120" y2="100" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor={product.accentFrom} />
                <stop offset="100%" stopColor={product.accentTo} />
              </linearGradient>
            </defs>
            <path d="M20 58 C20 28 100 28 100 58" stroke={`url(#cart-grad-${key})`} strokeWidth="4" strokeLinecap="round" fill="none" />
            <rect x="8" y="56" width="20" height="32" rx="10" fill={`url(#cart-grad-${key})`} opacity="0.9" />
            <rect x="92" y="56" width="20" height="32" rx="10" fill={`url(#cart-grad-${key})`} opacity="0.9" />
            <rect x="11" y="60" width="14" height="24" rx="7" fill="rgba(0,0,0,0.25)" />
            <rect x="95" y="60" width="14" height="24" rx="7" fill="rgba(0,0,0,0.25)" />
          </svg>
        )}
      </div>

      {/* Details */}
      <div className="flex-1 min-w-0">
        <p className="font-body text-xs font-medium tracking-[0.12em] uppercase mb-0.5" style={{ color: product.accentFrom }}>
          {product.category}
        </p>
        <h3 className="font-heading font-bold text-base truncate" style={{ color: 'var(--color-text)' }}>
          {product.name}
        </h3>
        <div className="flex items-center gap-2 mt-1">
          <div className="w-3 h-3 rounded-full" style={{ background: color.hex, border: '1px solid rgba(255,255,255,0.2)' }} />
          <span className="font-body text-xs" style={{ color: 'var(--color-text-muted)' }}>{color.name}</span>
        </div>
      </div>

      {/* Quantity stepper */}
      <div className="flex items-center rounded-xl overflow-hidden" style={{ border: '1px solid var(--color-border)' }}>
        <button
          onClick={() => quantity > 1 ? onQtyChange(key, quantity - 1) : handleRemove()}
          className="w-9 h-9 flex items-center justify-center font-body text-lg transition-colors hover:bg-white/5"
          style={{ color: 'var(--color-text)' }}
          aria-label="Decrease quantity"
        >
          −
        </button>
        <span
          className="w-10 h-9 flex items-center justify-center font-heading font-bold text-sm tabular-nums"
          style={{ color: 'var(--color-text)', borderLeft: '1px solid var(--color-border)', borderRight: '1px solid var(--color-border)' }}
          aria-live="polite"
        >
          {quantity}
        </span>
        <button
          onClick={() => onQtyChange(key, quantity + 1)}
          className="w-9 h-9 flex items-center justify-center font-body text-lg transition-colors hover:bg-white/5"
          style={{ color: 'var(--color-text)' }}
          aria-label="Increase quantity"
        >
          +
        </button>
      </div>

      {/* Price */}
      <div className="text-right min-w-[72px]">
        <p className="font-heading font-extrabold text-lg tabular-nums" style={{ color: 'var(--color-text)' }}>
          ${(product.price * quantity).toFixed(2)}
        </p>
        {quantity > 1 && (
          <p className="font-body text-xs" style={{ color: 'var(--color-text-muted)' }}>
            ${product.price} each
          </p>
        )}
      </div>

      {/* Remove */}
      <button
        onClick={handleRemove}
        className="flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center transition-colors hover:bg-red-500/10"
        style={{ color: 'var(--color-text-muted)' }}
        aria-label={`Remove ${product.name} from cart`}
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>
  )
}

// ─── Order Summary ────────────────────────────────────────────────────────────
function OrderSummary({ subtotal, promoApplied, discount, onCheckout }) {
  const shipping = subtotal > 0 ? (subtotal >= 200 ? 0 : 15) : 0
  const tax = (subtotal - discount) * 0.08
  const total = subtotal - discount + shipping + tax

  return (
    <div
      className="glass-card rounded-2xl p-6 flex flex-col gap-5 sticky top-24"
      style={{ border: '1px solid rgba(255,255,255,0.07)' }}
    >
      <h2 className="font-heading font-bold text-xl" style={{ color: 'var(--color-text)' }}>Order Summary</h2>

      <div className="flex flex-col gap-3">
        {[
          { label: 'Subtotal', value: `$${subtotal.toFixed(2)}` },
          { label: 'Shipping', value: shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`, accent: shipping === 0 },
          promoApplied && { label: `Discount (${promoApplied})`, value: `-$${discount.toFixed(2)}`, accent: true, green: true },
          { label: 'Tax (8%)', value: `$${tax.toFixed(2)}` },
        ].filter(Boolean).map((row) => (
          <div key={row.label} className="flex items-center justify-between">
            <span className="font-body text-sm" style={{ color: 'var(--color-text-muted)' }}>{row.label}</span>
            <span
              className="font-body text-sm font-semibold"
              style={{ color: row.green ? '#22c55e' : row.accent ? 'var(--color-accent)' : 'var(--color-text)' }}
            >
              {row.value}
            </span>
          </div>
        ))}
      </div>

      <div
        className="flex items-center justify-between pt-4"
        style={{ borderTop: '1px solid var(--color-border)' }}
      >
        <span className="font-heading font-bold text-lg" style={{ color: 'var(--color-text)' }}>Total</span>
        <span className="font-heading font-extrabold text-2xl" style={{ color: 'var(--color-text)' }}>
          ${total.toFixed(2)}
        </span>
      </div>

      {shipping > 0 && (
        <p className="font-body text-xs text-center" style={{ color: 'var(--color-text-muted)' }}>
          Add ${(200 - subtotal).toFixed(0)} more for free shipping
        </p>
      )}

      <button
        onClick={onCheckout}
        disabled={subtotal === 0}
        className="btn-primary w-full justify-center text-base"
        style={{ opacity: subtotal === 0 ? 0.5 : 1, cursor: subtotal === 0 ? 'not-allowed' : 'pointer' }}
      >
        Proceed to Checkout
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
        </svg>
      </button>

      <div className="flex flex-col gap-2">
        {['256-bit SSL encryption', 'Secure payment processing', 'Money-back guarantee'].map((t) => (
          <div key={t} className="flex items-center gap-2">
            <span className="text-xs" style={{ color: 'var(--color-accent)' }}>🔒</span>
            <span className="font-body text-xs" style={{ color: 'var(--color-text-muted)' }}>{t}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

// ─── Cart Page ────────────────────────────────────────────────────────────────
export default function CartPage() {
  const navigate = useNavigate()
  const { items, removeItem, updateQuantity, subtotal } = useCart()
  const [promoCode, setPromoCode] = useState('')
  const [promoApplied, setPromoApplied] = useState(null)
  const [promoError, setPromoError] = useState('')
  const discount = promoApplied ? subtotal * 0.1 : 0

  const VALID_CODES = { 'AUDIORA10': 0.1, 'WELCOME': 0.1 }

  function applyPromo() {
    const code = promoCode.trim().toUpperCase()
    if (VALID_CODES[code]) {
      setPromoApplied(code)
      setPromoError('')
    } else {
      setPromoError('Invalid promo code. Try AUDIORA10')
      setPromoApplied(null)
    }
  }

  return (
    <div className="min-h-screen" style={{ background: 'var(--color-background)' }}>
      <div className="h-16 md:h-[72px]" />

      <div className="container-base py-12 md:py-20">
        {/* Header */}
        <div className="flex items-center justify-between mb-10">
          <div>
            <h1 className="font-heading font-extrabold text-3xl md:text-4xl" style={{ color: 'var(--color-text)' }}>
              Your Cart
            </h1>
            <p className="font-body text-sm mt-1" style={{ color: 'var(--color-text-muted)' }}>
              {items.length === 0 ? 'Empty' : `${items.reduce((s, i) => s + i.quantity, 0)} item${items.reduce((s, i) => s + i.quantity, 0) !== 1 ? 's' : ''}`}
            </p>
          </div>
          <button
            onClick={() => navigate('/shop')}
            className="btn-ghost !py-2.5 !px-5 !text-sm"
          >
            ← Continue Shopping
          </button>
        </div>

        {items.length === 0 ? (
          <EmptyCart onShop={() => navigate('/shop')} />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            {/* Cart items */}
            <div className="lg:col-span-2 flex flex-col gap-4">
              {items.map((item) => (
                <CartItem
                  key={item.key}
                  item={item}
                  onQtyChange={updateQuantity}
                  onRemove={removeItem}
                />
              ))}

              {/* Promo code */}
              <div className="glass-card rounded-2xl p-5 flex flex-col gap-3">
                <p className="font-body text-sm font-semibold" style={{ color: 'var(--color-text)' }}>
                  Promo Code
                </p>
                <div className="flex gap-3">
                  <input
                    type="text"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && applyPromo()}
                    placeholder="Enter code (e.g. AUDIORA10)"
                    className="flex-1 checkout-input"
                    aria-label="Promo code"
                  />
                  <button
                    onClick={applyPromo}
                    className="btn-ghost !py-2.5 !px-5 !text-sm flex-shrink-0"
                  >
                    Apply
                  </button>
                </div>
                {promoApplied && (
                  <p className="font-body text-xs" style={{ color: '#22c55e' }}>
                    ✓ Code "{promoApplied}" applied — 10% off
                  </p>
                )}
                {promoError && (
                  <p className="font-body text-xs" style={{ color: '#f87171' }}>{promoError}</p>
                )}
              </div>
            </div>

            {/* Order summary */}
            <div>
              <OrderSummary
                subtotal={subtotal}
                promoApplied={promoApplied}
                discount={discount}
                onCheckout={() => navigate('/checkout')}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
