import { useEffect, useState, useRef } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { INFO_PAGES } from '../data/infoPages'
import { useIntersectionObserver } from '../hooks/useScrollReveal'
import { getImageFilter } from '../utils/colorFilter'

// ─── Interactive Sound Lab Workbench ────────────────────────────────────────
function SoundLabView({ page }) {
  const [preset, setPreset] = useState('planar') // planar, bass, analytical
  const [waveFrequency, setWaveFrequency] = useState(1.2)
  const [ancEnabled, setAncEnabled] = useState(false)
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let animationId
    let phase = 0

    const resizeCanvas = () => {
      const rect = canvas.parentElement.getBoundingClientRect()
      canvas.width = rect.width * (window.devicePixelRatio || 1)
      canvas.height = rect.height * (window.devicePixelRatio || 1)
      ctx.scale(window.devicePixelRatio || 1, window.devicePixelRatio || 1)
    }

    resizeCanvas()
    window.addEventListener('resize', resizeCanvas)

    const render = () => {
      const width = canvas.width / (window.devicePixelRatio || 1)
      const height = canvas.height / (window.devicePixelRatio || 1)

      ctx.clearRect(0, 0, width, height)

      // Draw sound grid lines
      ctx.strokeStyle = 'rgba(255,255,255,0.03)'
      ctx.lineWidth = 1
      for (let i = 0; i < width; i += 40) {
        ctx.beginPath()
        ctx.moveTo(i, 0)
        ctx.lineTo(i, height)
        ctx.stroke()
      }
      for (let j = 0; j < height; j += 40) {
        ctx.beginPath()
        ctx.moveTo(0, j)
        ctx.lineTo(width, j)
        ctx.stroke()
      }

      // Waveform drawing
      ctx.beginPath()
      ctx.lineWidth = 2.5
      
      let glowColor = '#3b82f6'
      if (preset === 'bass') glowColor = '#8b5cf6'
      if (preset === 'analytical') glowColor = '#14b8a6'
      if (ancEnabled) glowColor = '#10b981'

      ctx.strokeStyle = glowColor
      ctx.shadowBlur = 16
      ctx.shadowColor = glowColor

      for (let x = 0; x < width; x++) {
        let y = height / 2
        
        let amp = height / 4
        if (ancEnabled) {
          amp = 3 + Math.sin(x * 0.05 + phase * 2) * 2.5
        } else if (preset === 'bass') {
          amp = (height / 3.2) * (1 + Math.sin(x * 0.005 + phase * 0.5) * 0.3)
        } else if (preset === 'analytical') {
          amp = (height / 5) * (0.8 + Math.cos(x * 0.01 + phase) * 0.2)
        }

        const freqVal = preset === 'analytical' ? 0.035 : preset === 'bass' ? 0.012 : 0.022
        y += Math.sin(x * freqVal * waveFrequency + phase) * amp

        if (x === 0) ctx.moveTo(x, y)
        else ctx.lineTo(x, y)
      }

      ctx.stroke()
      ctx.shadowBlur = 0 // reset glow shadow

      // Center reference line
      ctx.beginPath()
      ctx.lineWidth = 1
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.07)'
      ctx.setLineDash([5, 8])
      ctx.moveTo(0, height / 2)
      ctx.lineTo(width, height / 2)
      ctx.stroke()
      ctx.setLineDash([])

      phase += ancEnabled ? 0.015 : preset === 'analytical' ? 0.05 : preset === 'bass' ? 0.025 : 0.035
      animationId = requestAnimationFrame(render)
    }

    render()

    return () => {
      cancelAnimationFrame(animationId)
      window.removeEventListener('resize', resizeCanvas)
    }
  }, [preset, waveFrequency, ancEnabled])

  return (
    <div className="flex flex-col gap-12">
      {/* Interactive visualizer stage */}
      <div className="glass-card rounded-3xl p-6 md:p-8 flex flex-col gap-6 relative overflow-hidden" style={{ border: '1px solid rgba(255,255,255,0.08)' }}>
        {/* Glow */}
        <div className="absolute top-0 right-0 w-64 h-64 rounded-full pointer-events-none filter blur-[80px]" style={{ background: preset === 'bass' ? 'rgba(139,92,246,0.1)' : preset === 'analytical' ? 'rgba(20,184,166,0.1)' : 'rgba(59,130,246,0.1)' }} />
        
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 z-10">
          <div>
            <h3 className="font-heading font-extrabold text-xl text-white">Frequency Response Simulator</h3>
            <p className="font-body text-xs text-gray-400 mt-1">Real-time driver tuning and pressure analysis</p>
          </div>
          
          <div className="flex gap-2">
            {[
              { id: 'planar', label: 'Planar Ref', color: 'rgba(59,130,246,0.15)' },
              { id: 'bass', label: 'Sub-Bass Boost', color: 'rgba(139,92,246,0.15)' },
              { id: 'analytical', label: 'Analytical', color: 'rgba(20,184,166,0.15)' },
            ].map((p) => (
              <button
                key={p.id}
                onClick={() => { setPreset(p.id); setAncEnabled(false) }}
                className="px-3 py-1.5 rounded-lg text-xs font-body font-semibold transition-all duration-200"
                style={{
                  background: preset === p.id ? 'var(--color-primary)' : p.color,
                  border: `1px solid ${preset === p.id ? 'var(--color-primary)' : 'rgba(255,255,255,0.05)'}`,
                  color: preset === p.id ? '#fff' : 'var(--color-text-muted)',
                }}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        {/* Canvas Display */}
        <div className="relative w-full h-[220px] rounded-2xl bg-black/40 border border-white/5 flex items-center justify-center">
          <canvas ref={canvasRef} className="absolute inset-0 w-full h-full rounded-2xl" />
          <div className="absolute bottom-4 right-4 flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/60 backdrop-blur-md border border-white/10">
            <span className="w-2.5 h-2.5 rounded-full animate-ping" style={{ background: ancEnabled ? '#10b981' : preset === 'bass' ? '#8b5cf6' : preset === '#14b8a6' ? '#14b8a6' : '#3b82f6' }} />
            <span className="font-body text-[10px] uppercase tracking-wider text-white">
              {ancEnabled ? 'ANC Mode Active' : `${preset} Sweep`}
            </span>
          </div>
        </div>

        {/* Controls Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 z-10">
          <div className="flex flex-col gap-2">
            <label className="font-body text-xs font-semibold text-gray-300 flex justify-between">
              <span>Drive Signal Frequency</span>
              <span className="font-mono text-blue-400">{(waveFrequency * 1000).toFixed(0)} Hz</span>
            </label>
            <input
              type="range"
              min="0.4"
              max="2.5"
              step="0.05"
              value={waveFrequency}
              onChange={(e) => { setWaveFrequency(parseFloat(e.target.value)); setAncEnabled(false) }}
              className="w-full accent-blue-500 cursor-pointer h-1.5 bg-white/10 rounded-lg appearance-none"
            />
          </div>

          <div className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/5">
            <div>
              <span className="font-heading font-extrabold text-sm text-white block">Adaptive ANC Simulator</span>
              <span className="font-body text-xs text-gray-400">Dampens acoustic chamber noise feedback loop</span>
            </div>
            <button
              onClick={() => setAncEnabled(!ancEnabled)}
              className="px-4 py-2 rounded-xl text-xs font-body font-bold transition-all duration-300"
              style={{
                background: ancEnabled ? '#10b981' : 'transparent',
                border: `1px solid ${ancEnabled ? '#10b981' : 'rgba(255,255,255,0.1)'}`,
                color: ancEnabled ? '#08080a' : '#fff',
              }}
            >
              {ancEnabled ? 'Active' : 'Bypass'}
            </button>
          </div>
        </div>
      </div>

      {/* Structured Info Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {page.content.map((sec) => (
          <div key={sec.heading} className="glass-card rounded-2xl p-6 flex flex-col gap-3">
            <span className="font-heading font-extrabold text-base text-white">{sec.heading}</span>
            <p className="font-body text-sm leading-relaxed text-gray-400">{sec.body}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

// ─── Interactive Journey Timeline (About/Story) ────────────────────────────
function AboutStoryView({ page }) {
  const [activeStep, setActiveStep] = useState(0)
  
  const STEPS = [
    {
      year: '2024',
      title: 'The Genesis',
      location: 'Copenhagen, Denmark',
      description: 'AUDIORA is established as an acoustic research collective. The goal: dismantle bulky, over-designed, low-comfort audio chassis and replace them with featherlight premium titanium structures.',
    },
    {
      year: '2025',
      title: 'Planar Magnetic Core',
      location: 'Tokyo Acoustical Lab',
      description: 'Engineering team builds a custom planar diaphragm that achieves 5-40kHz range. The dual-sided neodymium magnet array ensures uniform air pressure, eliminating diaphragm distortion completely.',
    },
    {
      year: '2026',
      title: 'The Flagship Debut',
      location: 'Global Rollout',
      description: 'AUDIORA launches the X1 Pro Flagship headphone. Integrating premium dark aesthetic elements, ultra-soft lambskin memory foam cups, and the smart ANC calibration loop.',
    }
  ]

  return (
    <div className="flex flex-col gap-12">
      {/* Philosophy Pillar Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {[
          { title: 'Acoustic Truth', body: 'We prioritize pure frequency output above all else. No artificial midbass peaks, no harsh sibilants.' },
          { title: 'Minimalist Focus', body: 'Industrial structures built strictly to minimize head fatigue, pressure, and thermal buildup.' },
          { title: 'Tokyo-Copenhagen Dualism', body: 'Nordic functional aesthetics coupled with advanced Japanese precision acoustic components.' }
        ].map((phil, i) => (
          <div key={phil.title} className="glass-card rounded-2xl p-6 flex flex-col gap-3 hover:-translate-y-1 transition-transform duration-300" style={{ border: '1px solid rgba(255,255,255,0.06)' }}>
            <span className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-body font-bold" style={{ background: 'rgba(59,130,246,0.15)', color: 'var(--color-accent)' }}>
              {i + 1}
            </span>
            <h3 className="font-heading font-extrabold text-base text-white mt-1">{phil.title}</h3>
            <p className="font-body text-xs leading-relaxed text-gray-400">{phil.body}</p>
          </div>
        ))}
      </div>

      {/* Interactive Timeline Slider */}
      <div className="glass-card rounded-3xl p-6 md:p-8 flex flex-col gap-6 relative overflow-hidden" style={{ border: '1px solid rgba(255,255,255,0.08)' }}>
        <div className="flex justify-between items-center border-b border-white/5 pb-6">
          <h3 className="font-heading font-extrabold text-xl text-white">Our Journey</h3>
          <div className="flex gap-1.5">
            {STEPS.map((s, idx) => (
              <button
                key={s.year}
                onClick={() => setActiveStep(idx)}
                className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-heading font-extrabold transition-all duration-300"
                style={{
                  background: activeStep === idx ? 'var(--color-primary)' : 'rgba(255,255,255,0.05)',
                  color: activeStep === idx ? '#fff' : 'var(--color-text-muted)',
                  border: `1px solid ${activeStep === idx ? 'var(--color-primary)' : 'transparent'}`,
                }}
              >
                {s.year.slice(-2)}
              </button>
            ))}
          </div>
        </div>

        {/* Step details slide */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start py-2">
          <div className="md:col-span-1 flex flex-col gap-1">
            <span className="font-body text-xs font-semibold tracking-wider text-blue-400 uppercase">{STEPS[activeStep].year} Milestone</span>
            <h4 className="font-heading font-extrabold text-lg text-white leading-tight mt-1">{STEPS[activeStep].title}</h4>
            <span className="font-body text-xs text-gray-500 mt-0.5">{STEPS[activeStep].location}</span>
          </div>
          <div className="md:col-span-2">
            <p className="font-body text-sm leading-relaxed text-gray-300">{STEPS[activeStep].description}</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function InfoPage() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const page = INFO_PAGES[slug]

  const [headerRef, headerVisible] = useIntersectionObserver({ threshold: 0.1 })
  const [contentRef, contentVisible] = useIntersectionObserver({ threshold: 0.1 })

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [slug])

  if (!page) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-6" style={{ background: 'var(--color-background)' }}>
        <h1 className="font-heading font-bold text-3xl" style={{ color: 'var(--color-text)' }}>Page not found</h1>
        <button onClick={() => navigate('/')} className="btn-primary">Back to Home</button>
      </div>
    )
  }

  const isSoundLab = slug === 'sound-lab'
  const isAbout = slug === 'about'

  return (
    <div className="min-h-screen" style={{ background: 'var(--color-background)' }}>
      {/* Navbar spacer */}
      <div className="h-16 md:h-[72px]" />

      {/* Decorative background grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.02]"
        style={{
          backgroundImage: 'linear-gradient(var(--color-border) 1px, transparent 1px), linear-gradient(90deg, var(--color-border) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
        }}
        aria-hidden="true"
      />

      <div className="container-base max-w-4xl py-20 md:py-28 relative z-10 flex flex-col gap-16">
        
        {/* Editorial Header */}
        <header
          ref={headerRef}
          className="flex flex-col items-start gap-4 transition-all duration-700"
          style={{
            opacity: headerVisible ? 1 : 0,
            transform: headerVisible ? 'translateY(0)' : 'translateY(24px)',
          }}
        >
          <span
            className="font-body text-xs font-semibold tracking-[0.2em] uppercase"
            style={{ color: 'var(--color-accent)' }}
          >
            {page.eyebrow}
          </span>
          <h1
            className="font-heading font-extrabold leading-tight"
            style={{ fontSize: 'clamp(2.25rem, 5vw, 4rem)', color: 'var(--color-text)', letterSpacing: '-0.02em' }}
          >
            {page.title}
          </h1>
          <div
            className="w-12 h-0.5 mt-4"
            style={{ background: 'var(--color-primary)' }}
            aria-hidden="true"
          />
          <p
            className="font-heading text-lg md:text-xl leading-relaxed mt-6"
            style={{ color: 'var(--color-text)', opacity: 0.9 }}
          >
            {page.tagline}
          </p>
        </header>

        {/* Custom Interactive Views */}
        <section
          ref={contentRef}
          className="flex flex-col gap-12 transition-all duration-700 delay-100"
          style={{
            opacity: contentVisible ? 1 : 0,
            transform: contentVisible ? 'translateY(0)' : 'translateY(24px)',
          }}
        >
          {isSoundLab ? (
            <SoundLabView page={page} />
          ) : isAbout ? (
            <AboutStoryView page={page} />
          ) : (
            // Default Editorial Content (Warranty, Shipping, Privacy, etc.)
            page.content.map((sec, i) => (
              <div
                key={sec.heading}
                className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-10"
                style={{ borderTop: '1px solid var(--color-border)' }}
              >
                <h2
                  className="font-heading font-bold text-lg md:text-xl md:col-span-1"
                  style={{ color: 'var(--color-text)' }}
                >
                  {String(i + 1).padStart(2, '0')} // {sec.heading}
                </h2>
                <div className="md:col-span-2">
                  <p
                    className="font-body text-base leading-relaxed"
                    style={{ color: 'var(--color-text-muted)' }}
                  >
                    {sec.body}
                  </p>
                </div>
              </div>
            ))
          )}
        </section>

        {/* Back Button */}
        <footer className="pt-12" style={{ borderTop: '1px solid var(--color-border)' }}>
          <button
            onClick={() => navigate(-1)}
            className="btn-ghost !py-2.5 !px-6 !text-sm"
          >
            ← Back
          </button>
        </footer>

      </div>
    </div>
  )
}

