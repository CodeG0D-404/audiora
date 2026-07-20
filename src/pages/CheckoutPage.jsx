import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'

// ─── Steps ────────────────────────────────────────────────────────────────────
const STEPS = [
  { id: 1, label: 'Information' },
  { id: 2, label: 'Shipping' },
  { id: 3, label: 'Delivery' },
  { id: 4, label: 'Payment' },
]

// ─── Progress Indicator ───────────────────────────────────────────────────────
function StepIndicator({ current }) {
  return (
    <div className="flex items-center gap-0 w-full max-w-lg mx-auto" role="progressbar" aria-valuemin={1} aria-valuemax={4} aria-valuenow={current}>
      {STEPS.map((step, i) => {
        const done = step.id < current
        const active = step.id === current
        return (
          <div key={step.id} className="flex items-center flex-1">
            {/* Circle */}
            <div className="flex flex-col items-center gap-1.5 flex-shrink-0">
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-body font-bold transition-all duration-400"
                style={{
                  background: done
                    ? 'var(--color-primary)'
                    : active
                    ? 'rgba(59,130,246,0.15)'
                    : 'rgba(255,255,255,0.04)',
                  border: done
                    ? '2px solid var(--color-primary)'
                    : active
                    ? '2px solid var(--color-primary)'
                    : '2px solid var(--color-border)',
                  color: done || active ? '#fff' : 'var(--color-text-muted)',
                  boxShadow: active ? '0 0 16px rgba(59,130,246,0.4)' : 'none',
                }}
                aria-label={`Step ${step.id}: ${step.label}`}
              >
                {done ? (
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                ) : step.id}
              </div>
              <span
                className="font-body text-xs whitespace-nowrap hidden sm:block"
                style={{ color: active ? 'var(--color-text)' : 'var(--color-text-muted)' }}
              >
                {step.label}
              </span>
            </div>
            {/* Connector */}
            {i < STEPS.length - 1 && (
              <div
                className="flex-1 h-px mx-1.5 transition-all duration-500"
                style={{
                  background: done
                    ? 'var(--color-primary)'
                    : 'var(--color-border)',
                }}
                aria-hidden="true"
              />
            )}
          </div>
        )
      })}
    </div>
  )
}

// ─── Floating Label Input ─────────────────────────────────────────────────────
function FloatingInput({ label, type = 'text', value, onChange, error, required, id, autoComplete }) {
  const [focused, setFocused] = useState(false)
  const raised = focused || value

  return (
    <div className="relative">
      <input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        required={required}
        autoComplete={autoComplete}
        className="checkout-input w-full pt-6 pb-2"
        aria-describedby={error ? `${id}-error` : undefined}
        aria-invalid={!!error}
        placeholder=" "
      />
      <label
        htmlFor={id}
        className="absolute left-4 transition-all duration-200 pointer-events-none font-body"
        style={{
          top: raised ? '6px' : '50%',
          transform: raised ? 'none' : 'translateY(-50%)',
          fontSize: raised ? '10px' : '14px',
          letterSpacing: raised ? '0.08em' : '0',
          textTransform: raised ? 'uppercase' : 'none',
          color: focused ? 'var(--color-accent)' : error ? '#f87171' : 'var(--color-text-muted)',
        }}
      >
        {label}{required && ' *'}
      </label>
      {error && (
        <p id={`${id}-error`} className="font-body text-xs mt-1 ml-1" style={{ color: '#f87171' }} role="alert">
          {error}
        </p>
      )}
    </div>
  )
}

// ─── Floating Select ──────────────────────────────────────────────────────────
function FloatingSelect({ label, value, onChange, error, id, options }) {
  const [focused, setFocused] = useState(false)
  const raised = focused || value

  return (
    <div className="relative">
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        className="checkout-input w-full pt-6 pb-2 appearance-none cursor-pointer"
        aria-invalid={!!error}
      >
        <option value="" disabled hidden />
        {options.map((o) => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>
      <label
        htmlFor={id}
        className="absolute left-4 transition-all duration-200 pointer-events-none font-body"
        style={{
          top: raised ? '6px' : '50%',
          transform: raised ? 'none' : 'translateY(-50%)',
          fontSize: raised ? '10px' : '14px',
          letterSpacing: raised ? '0.08em' : '0',
          textTransform: raised ? 'uppercase' : 'none',
          color: focused ? 'var(--color-accent)' : error ? '#f87171' : 'var(--color-text-muted)',
        }}
      >
        {label}
      </label>
      <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ color: 'var(--color-text-muted)' }}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </div>
      {error && <p className="font-body text-xs mt-1 ml-1" style={{ color: '#f87171' }}>{error}</p>}
    </div>
  )
}

// ─── Delivery Option ──────────────────────────────────────────────────────────
function DeliveryOption({ value, label, sublabel, price, eta, selected, onChange, icon }) {
  return (
    <button
      type="button"
      onClick={() => onChange(value)}
      className="w-full text-left p-5 rounded-2xl flex items-center gap-4 transition-all duration-200"
      style={{
        background: selected ? 'rgba(59,130,246,0.08)' : 'rgba(255,255,255,0.025)',
        border: `1px solid ${selected ? 'rgba(59,130,246,0.4)' : 'rgba(255,255,255,0.06)'}`,
        boxShadow: selected ? '0 0 20px rgba(59,130,246,0.12)' : 'none',
      }}
      aria-pressed={selected}
    >
      <span className="text-2xl flex-shrink-0">{icon}</span>
      <div className="flex-1 min-w-0">
        <p className="font-heading font-bold text-base" style={{ color: 'var(--color-text)' }}>{label}</p>
        <p className="font-body text-xs" style={{ color: 'var(--color-text-muted)' }}>{sublabel}</p>
        <p className="font-body text-xs mt-1" style={{ color: 'var(--color-accent)' }}>📦 {eta}</p>
      </div>
      <div className="text-right flex-shrink-0">
        <p className="font-heading font-bold text-lg" style={{ color: 'var(--color-text)' }}>{price}</p>
      </div>
      <div
        className="w-5 h-5 rounded-full flex-shrink-0 flex items-center justify-center"
        style={{
          border: `2px solid ${selected ? 'var(--color-primary)' : 'var(--color-border)'}`,
          background: selected ? 'var(--color-primary)' : 'transparent',
        }}
        aria-hidden="true"
      >
        {selected && (
          <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3">
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        )}
      </div>
    </button>
  )
}

// ─── Payment Method ───────────────────────────────────────────────────────────
function PaymentMethod({ value, label, icon, selected, onChange }) {
  return (
    <button
      type="button"
      onClick={() => onChange(value)}
      className="flex flex-col items-center gap-2 p-4 rounded-2xl transition-all duration-200"
      style={{
        background: selected ? 'rgba(59,130,246,0.08)' : 'rgba(255,255,255,0.025)',
        border: `1px solid ${selected ? 'rgba(59,130,246,0.4)' : 'rgba(255,255,255,0.06)'}`,
        boxShadow: selected ? '0 0 20px rgba(59,130,246,0.12)' : 'none',
        minWidth: '80px',
      }}
      aria-pressed={selected}
    >
      <span className="text-2xl">{icon}</span>
      <span className="font-body text-xs font-medium" style={{ color: selected ? 'var(--color-accent)' : 'var(--color-text-muted)' }}>{label}</span>
    </button>
  )
}

import { getImageFilter } from '../utils/colorFilter'

// ─── Order Summary Sidebar ────────────────────────────────────────────────────
function CheckoutSummary({ items, subtotal, delivery }) {
  const deliveryCost = delivery === 'express' ? 25 : delivery === 'same-day' ? 45 : (subtotal >= 200 ? 0 : 15)
  const tax = subtotal * 0.08
  const total = subtotal + deliveryCost + tax

  return (
    <div className="glass-card rounded-2xl p-6 sticky top-24 flex flex-col gap-5">
      <h2 className="font-heading font-bold text-lg" style={{ color: 'var(--color-text)' }}>Order Summary</h2>

      {/* Items */}
      <div className="flex flex-col gap-3 max-h-60 overflow-y-auto pr-1">
        {items.map((item) => (
          <div key={item.key} className="flex items-center gap-3">
            <div
              className="w-12 h-12 flex-shrink-0 rounded-xl flex items-center justify-center overflow-hidden"
              style={{ background: `${item.product.accentFrom}15`, border: '1px solid rgba(255,255,255,0.05)' }}
              aria-hidden="true"
            >
              {item.color?.image ? (
                <img
                  src={item.color.image}
                  alt={item.product.name}
                  className="w-full h-full object-contain p-1"
                  style={{
                    filter: (() => {
                      const f = getImageFilter(item.product.id, item.color.name)
                      return f && f !== 'none'
                        ? `${f} drop-shadow(0 4px 10px ${item.product.accentFrom}50)`
                        : `drop-shadow(0 4px 10px ${item.product.accentFrom}50)`
                    })(),
                  }}
                  loading="lazy"
                />
              ) : (
                <svg viewBox="0 0 120 100" fill="none" className="w-9 h-8">
                  <defs>
                    <linearGradient id={`sum-grad-${item.key}`} x1="0" y1="0" x2="120" y2="100" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor={item.product.accentFrom} />
                      <stop offset="100%" stopColor={item.product.accentTo} />
                    </linearGradient>
                  </defs>
                  <path d="M20 58 C20 28 100 28 100 58" stroke={`url(#sum-grad-${item.key})`} strokeWidth="4" strokeLinecap="round" fill="none" />
                  <rect x="8" y="56" width="20" height="32" rx="10" fill={`url(#sum-grad-${item.key})`} opacity="0.9" />
                  <rect x="92" y="56" width="20" height="32" rx="10" fill={`url(#sum-grad-${item.key})`} opacity="0.9" />
                </svg>
              )}
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-body text-xs font-medium truncate" style={{ color: 'var(--color-text)' }}>
                {item.product.shortName}
              </p>
              <p className="font-body text-xs" style={{ color: 'var(--color-text-muted)' }}>
                {item.color.name} · Qty {item.quantity}
              </p>
            </div>
            <span className="font-heading font-bold text-sm tabular-nums flex-shrink-0" style={{ color: 'var(--color-text)' }}>
              ${(item.product.price * item.quantity).toFixed(2)}
            </span>
          </div>
        ))}
      </div>

      {/* Totals */}
      <div className="flex flex-col gap-2 pt-4" style={{ borderTop: '1px solid var(--color-border)' }}>
        {[
          { label: 'Subtotal', value: `$${subtotal.toFixed(2)}` },
          { label: 'Shipping', value: deliveryCost === 0 ? 'Free' : `$${deliveryCost.toFixed(2)}` },
          { label: 'Tax (8%)', value: `$${tax.toFixed(2)}` },
        ].map((r) => (
          <div key={r.label} className="flex justify-between">
            <span className="font-body text-xs" style={{ color: 'var(--color-text-muted)' }}>{r.label}</span>
            <span className="font-body text-xs font-semibold" style={{ color: 'var(--color-text)' }}>{r.value}</span>
          </div>
        ))}
      </div>

      <div className="flex justify-between items-center pt-4" style={{ borderTop: '1px solid var(--color-border)' }}>
        <span className="font-heading font-bold text-base" style={{ color: 'var(--color-text)' }}>Total</span>
        <span className="font-heading font-extrabold text-2xl" style={{ color: 'var(--color-text)' }}>
          ${total.toFixed(2)}
        </span>
      </div>
    </div>
  )
}

// ─── Checkout Page ────────────────────────────────────────────────────────────
export default function CheckoutPage() {
  const navigate = useNavigate()
  const { items, subtotal, clearCart } = useCart()
  const [step, setStep] = useState(1)

  // Form state
  const [info, setInfo] = useState({ name: '', phone: '', email: '' })
  const [address, setAddress] = useState({ country: '', state: '', city: '', address: '', zip: '' })
  const [delivery, setDelivery] = useState('standard')
  const [payment, setPayment] = useState('card')
  const [cardNum, setCardNum] = useState('')
  const [cardExp, setCardExp] = useState('')
  const [cardCvv, setCardCvv] = useState('')
  const [cardName, setCardName] = useState('')
  const [errors, setErrors] = useState({})

  function validateStep1() {
    const e = {}
    if (!info.name.trim()) e.name = 'Full name is required'
    if (!info.phone.trim()) e.phone = 'Phone number is required'
    if (!info.email.trim()) e.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(info.email)) e.email = 'Enter a valid email'
    return e
  }

  function validateStep2() {
    const e = {}
    if (!address.country) e.country = 'Select a country'
    if (!address.city.trim()) e.city = 'City is required'
    if (!address.address.trim()) e.address = 'Address is required'
    if (!address.zip.trim()) e.zip = 'ZIP code is required'
    return e
  }

  function validateStep4() {
    if (payment !== 'card') return {}
    const e = {}
    if (!cardName.trim()) e.cardName = 'Name on card is required'
    if (!cardNum.trim() || cardNum.replace(/\s/g, '').length < 16) e.cardNum = 'Enter a valid card number'
    if (!cardExp.trim()) e.cardExp = 'Expiry is required'
    if (!cardCvv.trim() || cardCvv.length < 3) e.cardCvv = 'CVV is required'
    return e
  }

  function nextStep() {
    let e = {}
    if (step === 1) e = validateStep1()
    if (step === 2) e = validateStep2()
    if (step === 4) {
      e = validateStep4()
      if (Object.keys(e).length === 0) {
        // Payment success
        clearCart()
        navigate('/order-success')
        return
      }
    }
    setErrors(e)
    if (Object.keys(e).length === 0) {
      setErrors({})
      setStep((s) => s + 1)
    }
  }

  function formatCard(val) {
    return val.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim()
  }

  function formatExp(val) {
    const clean = val.replace(/\D/g, '').slice(0, 4)
    if (clean.length >= 2) return `${clean.slice(0, 2)}/${clean.slice(2)}`
    return clean
  }

  const COUNTRIES = ['United States', 'United Kingdom', 'Canada', 'Australia', 'Germany', 'France', 'India', 'Japan', 'Singapore'].map((c) => ({ value: c, label: c }))

  return (
    <div className="min-h-screen" style={{ background: 'var(--color-background)' }}>
      <div className="h-16 md:h-[72px]" />

      <div className="container-base py-12 md:py-20">
        {/* Header */}
        <div className="mb-10 text-center">
          <button
            onClick={() => navigate('/cart')}
            className="inline-flex items-center gap-2 font-body text-sm mb-6 transition-colors hover:text-white"
            style={{ color: 'var(--color-text-muted)' }}
          >
            ← Back to Cart
          </button>
          <h1 className="font-heading font-extrabold text-3xl md:text-4xl mb-6" style={{ color: 'var(--color-text)' }}>
            Checkout
          </h1>
          <StepIndicator current={step} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Form area */}
          <div className="lg:col-span-2">
            <div className="glass-card rounded-2xl p-6 md:p-8">

              {/* Step 1: Customer Info */}
              {step === 1 && (
                <div className="flex flex-col gap-6 animate-fade-up" style={{ animationDelay: '0s' }}>
                  <div>
                    <h2 className="font-heading font-bold text-xl mb-1" style={{ color: 'var(--color-text)' }}>Customer Information</h2>
                    <p className="font-body text-sm" style={{ color: 'var(--color-text-muted)' }}>Tell us a bit about yourself</p>
                  </div>
                  <div className="grid grid-cols-1 gap-4">
                    <FloatingInput id="full-name" label="Full Name" value={info.name} onChange={(v) => setInfo({ ...info, name: v })} error={errors.name} required />
                    <FloatingInput id="phone" label="Phone Number" type="tel" value={info.phone} onChange={(v) => setInfo({ ...info, phone: v })} error={errors.phone} required autoComplete="tel" />
                    <FloatingInput id="email" label="Email Address" type="email" value={info.email} onChange={(v) => setInfo({ ...info, email: v })} error={errors.email} required autoComplete="email" />
                  </div>
                </div>
              )}

              {/* Step 2: Shipping Address */}
              {step === 2 && (
                <div className="flex flex-col gap-6 animate-fade-up" style={{ animationDelay: '0s' }}>
                  <div>
                    <h2 className="font-heading font-bold text-xl mb-1" style={{ color: 'var(--color-text)' }}>Shipping Address</h2>
                    <p className="font-body text-sm" style={{ color: 'var(--color-text-muted)' }}>Where should we send your order?</p>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="sm:col-span-2">
                      <FloatingSelect id="country" label="Country" value={address.country} onChange={(v) => setAddress({ ...address, country: v })} error={errors.country} options={COUNTRIES} />
                    </div>
                    <FloatingInput id="state" label="State / Region" value={address.state} onChange={(v) => setAddress({ ...address, state: v })} autoComplete="address-level1" />
                    <FloatingInput id="city" label="City" value={address.city} onChange={(v) => setAddress({ ...address, city: v })} error={errors.city} required />
                    <div className="sm:col-span-2">
                      <FloatingInput id="address" label="Street Address" value={address.address} onChange={(v) => setAddress({ ...address, address: v })} error={errors.address} required autoComplete="street-address" />
                    </div>
                    <FloatingInput id="zip" label="ZIP / Postal Code" value={address.zip} onChange={(v) => setAddress({ ...address, zip: v })} error={errors.zip} required autoComplete="postal-code" />
                  </div>
                </div>
              )}

              {/* Step 3: Delivery */}
              {step === 3 && (
                <div className="flex flex-col gap-6 animate-fade-up" style={{ animationDelay: '0s' }}>
                  <div>
                    <h2 className="font-heading font-bold text-xl mb-1" style={{ color: 'var(--color-text)' }}>Delivery Method</h2>
                    <p className="font-body text-sm" style={{ color: 'var(--color-text-muted)' }}>Choose how fast you want it</p>
                  </div>
                  <div className="flex flex-col gap-3">
                    <DeliveryOption value="standard" label="Standard Delivery" sublabel="Delivered safely to your door" price={subtotal >= 200 ? 'Free' : '$15'} eta="5–7 business days" icon="📦" selected={delivery === 'standard'} onChange={setDelivery} />
                    <DeliveryOption value="express" label="Express Delivery" sublabel="Priority handling and shipping" price="$25" eta="2–3 business days" icon="⚡" selected={delivery === 'express'} onChange={setDelivery} />
                    <DeliveryOption value="same-day" label="Same Day Delivery" sublabel="Only available in select cities" price="$45" eta="Today by 9 PM" icon="🚀" selected={delivery === 'same-day'} onChange={setDelivery} />
                  </div>
                </div>
              )}

              {/* Step 4: Payment */}
              {step === 4 && (
                <div className="flex flex-col gap-6 animate-fade-up" style={{ animationDelay: '0s' }}>
                  <div>
                    <h2 className="font-heading font-bold text-xl mb-1" style={{ color: 'var(--color-text)' }}>Payment</h2>
                    <p className="font-body text-sm" style={{ color: 'var(--color-text-muted)' }}>All transactions are encrypted and secure</p>
                  </div>

                  {/* Payment methods */}
                  <div className="flex flex-wrap gap-3">
                    {[
                      { value: 'card', label: 'Card', icon: '💳' },
                      { value: 'upi', label: 'UPI', icon: '📲' },
                      { value: 'paypal', label: 'PayPal', icon: '🅿️' },
                      { value: 'apple-pay', label: 'Apple Pay', icon: '🍎' },
                      { value: 'google-pay', label: 'Google Pay', icon: '🅶' },
                    ].map((m) => (
                      <PaymentMethod key={m.value} {...m} selected={payment === m.value} onChange={setPayment} />
                    ))}
                  </div>

                  {/* Card fields */}
                  {payment === 'card' && (
                    <div className="grid grid-cols-1 gap-4">
                      <FloatingInput id="card-name" label="Name on Card" value={cardName} onChange={setCardName} error={errors.cardName} required />
                      <FloatingInput
                        id="card-num"
                        label="Card Number"
                        value={cardNum}
                        onChange={(v) => setCardNum(formatCard(v))}
                        error={errors.cardNum}
                        required
                        autoComplete="cc-number"
                      />
                      <div className="grid grid-cols-2 gap-4">
                        <FloatingInput id="card-exp" label="MM/YY" value={cardExp} onChange={(v) => setCardExp(formatExp(v))} error={errors.cardExp} required autoComplete="cc-exp" />
                        <FloatingInput id="card-cvv" label="CVV" type="password" value={cardCvv} onChange={(v) => setCardCvv(v.replace(/\D/g, '').slice(0, 4))} error={errors.cardCvv} required autoComplete="cc-csc" />
                      </div>
                    </div>
                  )}

                  {payment !== 'card' && (
                    <div
                      className="flex flex-col items-center gap-3 py-8 rounded-2xl"
                      style={{ background: 'rgba(255,255,255,0.025)', border: '1px solid rgba(255,255,255,0.06)' }}
                    >
                      <span className="text-4xl">{[{ value: 'upi', icon: '📲' }, { value: 'paypal', icon: '🅿️' }, { value: 'apple-pay', icon: '🍎' }, { value: 'google-pay', icon: '🅶' }].find(m => m.value === payment)?.icon}</span>
                      <p className="font-body text-sm" style={{ color: 'var(--color-text-muted)' }}>
                        You'll be redirected to complete payment via {payment === 'upi' ? 'UPI' : payment === 'paypal' ? 'PayPal' : payment === 'apple-pay' ? 'Apple Pay' : 'Google Pay'}.
                      </p>
                    </div>
                  )}

                  {/* Security note */}
                  <div className="flex items-center gap-2 pt-2">
                    <span className="text-sm">🔒</span>
                    <p className="font-body text-xs" style={{ color: 'var(--color-text-muted)' }}>
                      Your payment information is encrypted with 256-bit SSL. We never store card details.
                    </p>
                  </div>
                </div>
              )}

              {/* Navigation */}
              <div className={`flex items-center mt-8 pt-6 ${step > 1 ? 'justify-between' : 'justify-end'}`} style={{ borderTop: '1px solid var(--color-border)' }}>
                {step > 1 && (
                  <button
                    type="button"
                    onClick={() => { setErrors({}); setStep((s) => s - 1) }}
                    className="btn-ghost !py-3 !px-6"
                  >
                    ← Back
                  </button>
                )}
                <button
                  type="button"
                  onClick={nextStep}
                  className="btn-primary !py-3 !px-8"
                >
                  {step === 4 ? 'Place Order' : `Continue →`}
                </button>
              </div>
            </div>
          </div>

          {/* Sidebar summary */}
          <div>
            <CheckoutSummary items={items} subtotal={subtotal} delivery={delivery} />
          </div>
        </div>
      </div>
    </div>
  )
}
