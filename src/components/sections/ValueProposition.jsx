import { useEffect } from 'react'
import { useIntersectionObserver } from '../../hooks/useScrollReveal'
import { FeatureCard } from '../ui/Cards'
import { Button } from '../ui/Button'

const FEATURES = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.7} style={{ color: 'var(--color-accent)' }}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
      </svg>
    ),
    title: 'Spatial Audio Engine',
    description:
      'Our proprietary 40mm planar drivers deliver a three-dimensional soundstage so precise you can pinpoint every instrument. Music as the artist intended it.',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.7} style={{ color: 'var(--color-accent)' }}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" />
      </svg>
    ),
    title: 'Adaptive ANC –42dB',
    description:
      'Industry-leading active noise cancellation that reads your environment 40,000 times per second. Absolute silence, wherever you are.',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.7} style={{ color: 'var(--color-accent)' }}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    title: '40-Hour Battery',
    description:
      'A full work week of listening on a single charge. And when you need it fast — 15 minutes gives you 4 hours. Zero compromises.',
  },
]

export default function ValueProposition() {
  const [ref, isVisible] = useIntersectionObserver({ threshold: 0.1 })

  useEffect(() => {
    if (!isVisible || !ref.current) return
    const elements = ref.current.querySelectorAll('.reveal')
    elements.forEach((el) => el.classList.add('visible'))
  }, [isVisible, ref])

  return (
    <section
      id="sound-lab"
      ref={ref}
      className="relative py-24 md:py-32 overflow-hidden"
      aria-labelledby="features-heading"
    >
      {/* Subtle top-left glow */}
      <div
        className="absolute -top-20 -left-20 w-80 h-80 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(59,130,246,0.07) 0%, transparent 70%)' }}
        aria-hidden="true"
      />

      <div className="container-base flex flex-col gap-16">
        {/* Section header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex flex-col gap-4 max-w-xl">
            <span
              className="font-body text-xs font-medium tracking-[0.18em] uppercase reveal"
              style={{ color: 'var(--color-accent)' }}
            >
              Why AUDIORA
            </span>
            <h2
              id="features-heading"
              className="font-heading font-extrabold leading-tight reveal reveal-delay-1"
              style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', color: 'var(--color-text)' }}
            >
              Engineered at the{' '}
              <span className="gradient-text">edge of possibility.</span>
            </h2>
          </div>
          <div className="reveal reveal-delay-2">
            <Button href="#features" variant="ghost" id="explore-features-btn">
              Explore Features
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </Button>
          </div>
        </div>

        {/* Feature cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {FEATURES.map((feature, i) => (
            <FeatureCard key={feature.title} {...feature} delay={i * 120} />
          ))}
        </div>

        {/* Bottom detail strip */}
        <div
          className="flex flex-col sm:flex-row items-center justify-center gap-8 py-6 border-t border-b reveal reveal-delay-4"
          style={{ borderColor: 'var(--color-border)' }}
        >
          {[
            { value: '40mm', label: 'Planar Drivers' },
            { value: '5–40kHz', label: 'Frequency Response' },
            { value: '32Ω', label: 'Impedance' },
            { value: '280g', label: 'Ultra-Light Frame' },
          ].map(({ value, label }) => (
            <div key={label} className="flex flex-col items-center gap-1">
              <span className="font-heading font-bold text-2xl" style={{ color: 'var(--color-text)' }}>{value}</span>
              <span className="font-body text-xs tracking-wide" style={{ color: 'var(--color-text-muted)' }}>{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
