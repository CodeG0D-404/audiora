import { useEffect } from 'react'
import { SocialProofCanvas } from '../ui/CanvasBackground'
import { useIntersectionObserver } from '../../hooks/useScrollReveal'
import { TestimonialCard, StatCard } from '../ui/Cards'
import { Button } from '../ui/Button'

const TESTIMONIALS = [
  {
    name: 'Alex Chen',
    location: 'San Francisco, CA',
    avatar: 'AC',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&h=120&fit=crop&crop=face',
    rating: 5,
    quote:
      'I\'ve owned Sennheiser HD800s, Audeze LCD-X, and Sony WH-1000XM5. The AUDIORA X1 Pro blows them all out of the water. The spatial imaging is absolutely otherworldly.',
  },
  {
    name: 'Maya Patel',
    location: 'London, UK',
    avatar: 'MP',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&h=120&fit=crop&crop=face',
    rating: 5,
    quote:
      'As a mixing engineer, I need total accuracy. AUDIORA gives me that and then some. The flat response is genuinely reference-grade. These have replaced my studio monitors for late-night sessions.',
  },
  {
    name: 'Jordan Lee',
    location: 'Tokyo, Japan',
    avatar: 'JL',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&h=120&fit=crop&crop=face',
    rating: 5,
    quote:
      'The build quality is insane — you can feel every premium material. The ANC is so powerful it\'s almost unsettling. 10/10, would buy again without hesitation.',
  },
]

const STATS = [
  { value: '50K+', label: 'Happy Customers' },
  { value: '4.9★', label: 'Average Rating' },
  { value: '120+', label: 'Countries Served' },
]

export default function SocialProof() {
  const [ref, isVisible] = useIntersectionObserver({ threshold: 0.08 })

  useEffect(() => {
    if (!isVisible || !ref.current) return
    const elements = ref.current.querySelectorAll('.reveal')
    elements.forEach((el) => el.classList.add('visible'))
  }, [isVisible, ref])

  return (
    <section
      id="reviews"
      ref={ref}
      className="relative py-24 md:py-32 overflow-hidden"
      aria-labelledby="social-proof-heading"
    >
      {/* ── Background Layer Stack ──────────────────────────────── */}
      {/* Base surface */}
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'var(--color-surface)' }} aria-hidden="true" />

      {/* Animated canvas — particle field + ambient waveforms */}
      <SocialProofCanvas />

      {/* Central radial spotlight */}
      <div
        className="animate-pulse-ambient absolute pointer-events-none"
        style={{
          top: '5%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '1000px',
          height: '700px',
          background: 'radial-gradient(ellipse 70% 60% at 50% 30%, rgba(59,130,246,0.07) 0%, rgba(37,99,235,0.03) 50%, transparent 70%)',
          filter: 'blur(50px)',
        }}
        aria-hidden="true"
      />

      {/* Left ambient glow */}
      <div
        className="animate-pulse-ambient-alt absolute pointer-events-none rounded-full"
        style={{
          width: '500px',
          height: '500px',
          top: '10%',
          left: '-12%',
          background: 'radial-gradient(circle, rgba(96,165,250,0.06) 0%, transparent 70%)',
          filter: 'blur(60px)',
        }}
        aria-hidden="true"
      />

      {/* Right ambient glow */}
      <div
        className="animate-pulse-ambient absolute pointer-events-none rounded-full"
        style={{
          width: '450px',
          height: '450px',
          bottom: '5%',
          right: '-10%',
          background: 'radial-gradient(circle, rgba(59,130,246,0.05) 0%, transparent 70%)',
          filter: 'blur(60px)',
        }}
        aria-hidden="true"
      />

      {/* Top accent line */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 h-px pointer-events-none"
        style={{ width: '280px', background: 'linear-gradient(90deg, transparent, rgba(96,165,250,0.35), transparent)' }}
        aria-hidden="true"
      />

      {/* Bottom accent line */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 h-px pointer-events-none"
        style={{ width: '200px', background: 'linear-gradient(90deg, transparent, rgba(59,130,246,0.2), transparent)' }}
        aria-hidden="true"
      />

      <div className="relative container-base flex flex-col gap-16">

        {/* Section header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex flex-col gap-4">
            <span
              className="font-body text-xs font-medium tracking-[0.18em] uppercase reveal"
              style={{ color: 'var(--color-accent)' }}
            >
              Audiophile Approved
            </span>
            <h2
              id="social-proof-heading"
              className="font-heading font-extrabold leading-tight reveal reveal-delay-1"
              style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', color: 'var(--color-text)' }}
            >
              Why Customers Choose{' '}
              <span className="gradient-text">AUDIORA.</span>
            </h2>

            {/* Star row */}
            <div className="flex items-center gap-3 reveal reveal-delay-2">
              <div className="flex gap-1 text-2xl">
                {Array.from({ length: 5 }).map((_, i) => (
                  <span key={i} className="star-filled">★</span>
                ))}
              </div>
              <div className="flex flex-col">
                <span className="font-heading font-bold text-lg" style={{ color: 'var(--color-text)' }}>4.9 / 5</span>
                <span className="font-body text-xs" style={{ color: 'var(--color-text-muted)' }}>Based on 3,200+ verified reviews</span>
              </div>
            </div>
          </div>

          <div className="reveal reveal-delay-2">
            <Button href="#best-sellers" variant="ghost" id="see-best-sellers-btn">
              Explore Best Sellers
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </Button>
          </div>
        </div>

        {/* Testimonial cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {TESTIMONIALS.map((t, i) => (
            <TestimonialCard key={t.name} {...t} delay={i * 120} />
          ))}
        </div>

        {/* Stats row */}
        <div
          className="grid grid-cols-3 gap-4 py-10 border-t reveal reveal-delay-3"
          style={{ borderColor: 'var(--color-border)' }}
        >
          {STATS.map((stat, i) => (
            <StatCard key={stat.label} {...stat} delay={i * 100} />
          ))}
        </div>

        {/* Section CTA */}
        <div className="flex flex-col items-center gap-4 pt-2 reveal reveal-delay-4">
          <Button href="#shop" variant="primary" id="social-proof-shop-btn">
            Shop Now — From $199
          </Button>
          <p className="font-body text-xs" style={{ color: 'var(--color-text-muted)', opacity: 0.7 }}>
            Join 50,000+ happy customers worldwide
          </p>
        </div>
      </div>
    </section>
  )
}
