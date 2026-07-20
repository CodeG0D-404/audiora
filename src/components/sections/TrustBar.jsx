import { useEffect } from 'react'
import { useIntersectionObserver } from '../../hooks/useScrollReveal'

// ─── Trust Item ───────────────────────────────────────────────────
function TrustItem({ icon, label, sublabel, delay = 0 }) {
  return (
    <div
      className="flex flex-col md:flex-row items-center gap-2 md:gap-4 reveal text-center md:text-left flex-1 px-1 md:px-0"
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div
        className="w-9 h-9 md:w-10 md:h-10 rounded-xl flex items-center justify-center flex-shrink-0"
        style={{ background: 'rgba(59,130,246,0.1)', border: '1px solid rgba(59,130,246,0.18)' }}
        aria-hidden="true"
      >
        <div className="w-4 h-4 md:w-5 md:h-5 flex items-center justify-center [&>svg]:w-full [&>svg]:h-full">
          {icon}
        </div>
      </div>
      <div>
        <p className="font-body font-semibold text-[11px] sm:text-xs md:text-sm text-text-base leading-tight whitespace-normal md:whitespace-nowrap">{label}</p>
        <p className="font-body text-[10px] md:text-xs text-text-muted mt-0.5 leading-tight md:leading-normal">{sublabel}</p>
      </div>
    </div>
  )
}

// ─── Divider ──────────────────────────────────────────────────────
function Divider() {
  return (
    <div
      className="w-px h-8 md:h-10 self-center flex-shrink-0"
      style={{ background: 'var(--color-border)' }}
      aria-hidden="true"
    />
  )
}

// ─── Trust Bar ────────────────────────────────────────────────────
export default function TrustBar() {
  const [ref, isVisible] = useIntersectionObserver()

  useEffect(() => {
    if (isVisible && ref.current) {
      const elements = ref.current.querySelectorAll('.reveal')
      elements.forEach((el) => el.classList.add('visible'))
    }
  }, [isVisible, ref])

  const TRUST_ITEMS = [
    {
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} style={{ color: 'var(--color-accent)' }}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10" />
        </svg>
      ),
      label: 'Free Shipping',
      sublabel: 'On all orders worldwide',
    },
    {
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} style={{ color: 'var(--color-accent)' }}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
        </svg>
      ),
      label: '30-Day Returns',
      sublabel: 'No questions asked',
    },
    {
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} style={{ color: 'var(--color-accent)' }}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
      label: '2-Year Warranty',
      sublabel: 'Complete peace of mind',
    },
  ]

  return (
    <section
      ref={ref}
      className="relative py-5 md:py-8 border-y overflow-hidden"
      style={{ borderColor: 'var(--color-border)' }}
      aria-label="Trust signals"
    >
      {/* Subtle background */}
      <div className="absolute inset-0" style={{ background: 'var(--color-surface)' }} aria-hidden="true" />

      <div className="relative container-base">
        <div className="flex flex-row items-stretch md:items-center justify-center w-full">
          {TRUST_ITEMS.map((item, i) => (
            <div key={item.label} className="flex items-stretch md:items-center flex-1 md:flex-initial md:px-10 lg:px-16">
              <TrustItem {...item} delay={i * 100} />
              {i < TRUST_ITEMS.length - 1 && <Divider />}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
