// ─── Star Rating ──────────────────────────────────────────────────
export function StarRating({ rating = 5, max = 5, size = 'sm' }) {
  const sizeClass = size === 'lg' ? 'text-xl' : 'text-sm'
  return (
    <div className={`flex gap-0.5 ${sizeClass}`} aria-label={`${rating} out of ${max} stars`}>
      {Array.from({ length: max }).map((_, i) => (
        <span key={i} className={i < Math.floor(rating) ? 'star-filled' : 'star-empty'}>
          ★
        </span>
      ))}
    </div>
  )
}

// ─── Testimonial Card ─────────────────────────────────────────────
export function TestimonialCard({ name, location, avatar, quote, rating, image, delay = 0 }) {
  return (
    <article
      className="glass-card rounded-2xl p-6 flex flex-col gap-4 reveal"
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="flex items-center gap-1">
        <StarRating rating={rating} />
      </div>
      <blockquote className="font-body text-text-muted text-sm leading-relaxed flex-1">
        "{quote}"
      </blockquote>
      <footer className="flex items-center gap-3 pt-2 border-t border-border">
        {image ? (
          <img
            src={image}
            alt={name}
            className="w-9 h-9 rounded-full object-cover flex-shrink-0"
            loading="lazy"
            onError={(e) => {
              e.currentTarget.style.display = 'none'
              const fallbackEl = e.currentTarget.parentNode?.querySelector('.avatar-fallback')
              if (fallbackEl) fallbackEl.style.display = 'flex'
            }}
          />
        ) : null}
        <div
          className="avatar-fallback w-9 h-9 rounded-full flex items-center justify-center text-sm font-semibold flex-shrink-0"
          style={{
            background: 'var(--color-primary)',
            color: '#fff',
            display: image ? 'none' : 'flex'
          }}
          aria-hidden="true"
        >
          {avatar}
        </div>
        <div>
          <p className="text-sm font-semibold text-text-base font-body">{name}</p>
          <p className="text-xs text-text-muted font-body">{location}</p>
        </div>
      </footer>
    </article>
  )
}

// ─── Feature Card ─────────────────────────────────────────────────
export function FeatureCard({ icon, title, description, delay = 0 }) {
  return (
    <article
      className="glass-card rounded-2xl p-8 flex flex-col gap-5 group hover:border-blue-500/20 transition-colors duration-300 reveal"
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div
        className="w-12 h-12 rounded-xl flex items-center justify-center text-xl transition-transform duration-300 group-hover:scale-110"
        style={{ background: 'rgba(59,130,246,0.12)', border: '1px solid rgba(59,130,246,0.2)' }}
      >
        {icon}
      </div>
      <div className="flex flex-col gap-2">
        <h3 className="font-heading font-700 text-lg text-text-base">{title}</h3>
        <p className="font-body text-text-muted text-sm leading-relaxed">{description}</p>
      </div>
    </article>
  )
}

// ─── Stat Card ────────────────────────────────────────────────────
export function StatCard({ value, label, delay = 0 }) {
  return (
    <div
      className="flex flex-col items-center gap-1 reveal"
      style={{ transitionDelay: `${delay}ms` }}
    >
      <span className="font-heading font-extrabold text-4xl md:text-5xl gradient-text">{value}</span>
      <span className="font-body text-text-muted text-sm tracking-wide">{label}</span>
    </div>
  )
}
