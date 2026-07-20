import { useEffect, useRef } from 'react'

// ─── Shared canvas setup hook ──────────────────────────────────────────────
function useCanvas(drawFn, deps = []) {
  const canvasRef = useRef(null)
  const animRef = useRef(null)
  const stateRef = useRef({})

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')

    const resize = () => {
      const rect = canvas.parentElement.getBoundingClientRect()
      canvas.width = rect.width
      canvas.height = rect.height
    }

    resize()
    window.addEventListener('resize', resize)

    const loop = (ts) => {
      drawFn(ctx, canvas, stateRef, ts)
      animRef.current = requestAnimationFrame(loop)
    }
    animRef.current = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(animRef.current)
      window.removeEventListener('resize', resize)
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)

  return canvasRef
}

// ─── BEST SELLERS: Floating Musical Notes + Spectrum bars ─────────────────
export function BestSellersCanvas() {
  const notes = useRef([])
  const bars = useRef([])

  const canvasRef = useCanvas((ctx, canvas) => {
    const W = canvas.width
    const H = canvas.height
    if (W === 0) return

    // Init notes pool
    if (notes.current.length === 0) {
      const SYMBOLS = ['♪', '♫', '♬', '𝄞']
      for (let i = 0; i < 36; i++) { // Doubled the notes count to 36
        notes.current.push({
          x: Math.random() * W,
          y: Math.random() * H, // Initialize all over the height
          symbol: SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)],
          size: 14 + Math.random() * 12, // Slightly larger size
          speed: 0.38 + Math.random() * 0.45, // Faster speed to see the float
          opacity: 0,
          maxOpacity: 0.22 + Math.random() * 0.12, // Higher visibility opacity
          drift: (Math.random() - 0.5) * 0.35,
          rotation: (Math.random() - 0.5) * 0.8,
          rotSpeed: (Math.random() - 0.5) * 0.012,
          phase: Math.random() * Math.PI * 2,
        })
      }
    }

    // Init spectrum bars
    if (bars.current.length === 0) {
      const COUNT = 48
      for (let i = 0; i < COUNT; i++) {
        bars.current.push({
          phase: Math.random() * Math.PI * 2,
          speed: 0.018 + Math.random() * 0.022,
          maxH: 18 + Math.random() * 38,
        })
      }
    }

    ctx.clearRect(0, 0, W, H)

    const t = performance.now() / 1000

    // ── Floating musical notes ──────────────────────────────────────
    notes.current.forEach((n) => {
      n.y -= n.speed
      n.x += n.drift + Math.sin(t * 0.4 + n.phase) * 0.25
      n.rotation += n.rotSpeed

      // fade in near bottom, fade out near top
      const progress = 1 - n.y / H
      if (progress < 0.15) {
        n.opacity = (progress / 0.15) * n.maxOpacity
      } else if (progress > 0.75) {
        n.opacity = ((1 - progress) / 0.25) * n.maxOpacity
      } else {
        n.opacity = n.maxOpacity
      }

      // reset when off screen
      if (n.y < -40) {
        n.y = H + 20 + Math.random() * 30
        n.x = 30 + Math.random() * (W - 60)
        n.symbol = ['♪', '♫', '♬', '𝄞'][Math.floor(Math.random() * 4)]
        n.opacity = 0
      }

      // ── Twinkle logic (star sparkle at irregular intervals) ──────────
      // Dynamic envelope oscillates slowly; when above 0.72, the note twinkles/sparkles
      const twinkleEnvelope = Math.sin(t * 0.8 + n.phase * 3) * 0.5 + 0.5
      const isTwinkling = twinkleEnvelope > 0.72
      
      const twinkleFactor = isTwinkling 
        ? 1.0 + Math.abs(Math.sin(t * 18 + n.phase * 5)) * 0.35 
        : 1.0
        
      const finalOpacity = n.opacity * (isTwinkling ? 1.3 : 1.0)
      const shadowGlow = 6 + (isTwinkling ? Math.abs(Math.sin(t * 18)) * 14 : 0)

      ctx.save()
      ctx.translate(n.x, n.y)
      ctx.rotate(n.rotation)
      ctx.globalAlpha = Math.max(0, Math.min(1, finalOpacity))
      ctx.fillStyle = `rgba(96,165,250,${Math.min(1, finalOpacity)})`
      ctx.font = `${n.size * twinkleFactor}px serif`
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      
      // Twinkle Shadow Glow
      ctx.shadowColor = 'rgba(59,130,246,0.85)'
      ctx.shadowBlur = shadowGlow
      ctx.fillText(n.symbol, 0, 0)
      ctx.restore()
    })

    // ── Spectrum bars along bottom ──────────────────────────────────
    const barCount = bars.current.length
    const barW = 3
    const barGap = (W - barCount * barW) / (barCount + 1)
    const baseY = H

    bars.current.forEach((b, i) => {
      const x = barGap * (i + 1) + i * barW
      const level =
        Math.abs(Math.sin(t * b.speed + b.phase)) * 0.5 +
        Math.abs(Math.sin(t * b.speed * 1.8 + b.phase * 1.3)) * 0.3 +
        Math.abs(Math.cos(t * b.speed * 2.4 + b.phase * 0.7)) * 0.2
      const h = 6 + level * b.maxH
      const alpha = 0.06 + (h / (b.maxH + 6)) * 0.11

      const grad = ctx.createLinearGradient(x, baseY - h, x, baseY)
      grad.addColorStop(0, `rgba(96,165,250,${alpha})`)
      grad.addColorStop(1, `rgba(37,99,235,${alpha * 0.2})`)
      ctx.fillStyle = grad

      ctx.beginPath()
      ctx.roundRect(x, baseY - h, barW, h, 1.5)
      ctx.fill()
    })
  })

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      aria-hidden="true"
    />
  )
}

// ─── SOCIAL PROOF: Particle wave field + floating waveform ────────────────
export function SocialProofCanvas() {
  const particles = useRef([])

  const canvasRef = useCanvas((ctx, canvas) => {
    const W = canvas.width
    const H = canvas.height
    if (W === 0) return

    // Init particles
    if (particles.current.length === 0) {
      for (let i = 0; i < 55; i++) {
        particles.current.push({
          x: Math.random() * W,
          y: Math.random() * H,
          vx: (Math.random() - 0.5) * 0.18,
          vy: (Math.random() - 0.5) * 0.18,
          r: 0.8 + Math.random() * 1.8,
          opacity: 0.08 + Math.random() * 0.18,
          phase: Math.random() * Math.PI * 2,
        })
      }
    }

    ctx.clearRect(0, 0, W, H)
    const t = performance.now() / 1000

    // ── Update + draw particles ─────────────────────────────────────
    particles.current.forEach((p) => {
      p.x += p.vx + Math.sin(t * 0.3 + p.phase) * 0.06
      p.y += p.vy + Math.cos(t * 0.25 + p.phase) * 0.06
      if (p.x < 0) p.x = W
      if (p.x > W) p.x = 0
      if (p.y < 0) p.y = H
      if (p.y > H) p.y = 0

      const pulse = 0.7 + Math.sin(t * 0.8 + p.phase) * 0.3
      ctx.beginPath()
      ctx.arc(p.x, p.y, p.r * pulse, 0, Math.PI * 2)
      ctx.fillStyle = `rgba(96,165,250,${p.opacity * pulse})`
      ctx.shadowColor = 'rgba(59,130,246,0.6)'
      ctx.shadowBlur = 4
      ctx.fill()
      ctx.shadowBlur = 0
    })

    // ── Connection lines between close particles ────────────────────
    const LINK_DIST = 110
    for (let i = 0; i < particles.current.length; i++) {
      for (let j = i + 1; j < particles.current.length; j++) {
        const a = particles.current[i]
        const b = particles.current[j]
        const dx = a.x - b.x
        const dy = a.y - b.y
        const dist = Math.sqrt(dx * dx + dy * dy)
        if (dist < LINK_DIST) {
          const alpha = (1 - dist / LINK_DIST) * 0.055
          ctx.beginPath()
          ctx.strokeStyle = `rgba(96,165,250,${alpha})`
          ctx.lineWidth = 0.8
          ctx.moveTo(a.x, a.y)
          ctx.lineTo(b.x, b.y)
          ctx.stroke()
        }
      }
    }

    // ── Ambient waveform lines across middle ────────────────────────
    const WAVE_LAYERS = [
      { amp: 18, freq: 0.006, speed: 0.3, alpha: 0.055, yOffset: -60, width: 1.2 },
      { amp: 12, freq: 0.010, speed: 0.5, alpha: 0.04,  yOffset:  0,  width: 0.8 },
      { amp: 22, freq: 0.004, speed: 0.2, alpha: 0.03,  yOffset:  60, width: 1.5 },
    ]
    const midY = H / 2

    WAVE_LAYERS.forEach((wl) => {
      ctx.beginPath()
      ctx.lineWidth = wl.width
      ctx.strokeStyle = `rgba(96,165,250,${wl.alpha})`
      for (let x = 0; x <= W; x += 2) {
        const y = midY + wl.yOffset + Math.sin(x * wl.freq + t * wl.speed) * wl.amp
        if (x === 0) ctx.moveTo(x, y)
        else ctx.lineTo(x, y)
      }
      ctx.stroke()
    })
  })

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      aria-hidden="true"
    />
  )
}

// ─── CLOSING CTA: Lake Ripple — ~15° elevation perspective view ────────────
export function WooferCanvas() {
  const rings = useRef([])
  const lastSpawn = useRef(0)

  const canvasRef = useCanvas((ctx, canvas) => {
    const W = canvas.width
    const H = canvas.height
    if (W === 0) return

    const t = performance.now() / 1000
    const cx = W / 2

    ctx.clearRect(0, 0, W, H)

    // ── Perspective: ~12-15° elevation — very flat like the reference image ──
    // sin(12°) ≈ 0.20 → extremely flat ellipses
    const PERSP_SCALE = 0.20
    // Rings drift upward very subtly (nearly horizontal surface)
    const PERSP_RISE  = 0.06
    // Epicenter sits in the lower-centre of canvas
    const originY = H * 0.60
    const MAX_R   = W * 0.75

    // ── Spawn a tight cluster of 3 rings every beat ───────────────────────
    // Frequent spawning gives many rings visible at once (like the reference)
    const BEAT_INTERVAL = 1.05
    if (t - lastSpawn.current > BEAT_INTERVAL) {
      // Three waves per "drop", staggered 150ms apart
      ;[0, 0.15, 0.30].forEach((offset, idx) => {
        rings.current.push({
          r:     0,
          maxR:  MAX_R,
          born:  t + offset,
          alpha: 0.52 - idx * 0.08,
          lineW: 1.3  - idx * 0.15,
        })
      })
      lastSpawn.current = t
    }

    // ── Draw all active rings ─────────────────────────────────────────────
    rings.current = rings.current.filter((ring) => {
      const age = t - ring.born
      if (age < 0) return true                 // not yet spawned
      const progress = age / 7.0               // slow = many rings visible
      if (progress >= 1) return false

      ring.r = progress * ring.maxR
      // Power < 1 keeps rings visible longer before fading
      const eased = Math.pow(1 - progress, 0.55)
      const alpha = ring.alpha * eased

      const rx  = ring.r
      const ry  = ring.r * PERSP_SCALE
      // Centre rises slightly as ring expands (horizon recession)
      const eCY = originY - ring.r * PERSP_RISE
      const lw  = ring.lineW

      // ── Bottom arc (near / bright) ────────────────────────────────────
      ctx.beginPath()
      ctx.ellipse(cx, eCY, rx, ry, 0, 0, Math.PI)
      ctx.strokeStyle = `rgba(96,165,250,${alpha * 1.5})`
      ctx.lineWidth   = lw
      ctx.shadowColor = `rgba(59,130,246,${alpha * 0.65})`
      ctx.shadowBlur  = 7 * eased
      ctx.stroke()
      ctx.shadowBlur = 0

      // ── Top arc (far / dim) ───────────────────────────────────────────
      ctx.beginPath()
      ctx.ellipse(cx, eCY, rx, ry, 0, Math.PI, Math.PI * 2)
      ctx.strokeStyle = `rgba(59,130,246,${alpha * 0.32})`
      ctx.lineWidth   = lw * 0.55
      ctx.stroke()

      return true
    })

    // ── Central water-drop splash dome ─────────────────────────────────────
    const breathe  = Math.sin(t * 1.8) * 0.14
    const splashR  = 20 * (1 + breathe)
    const splashRY = splashR * PERSP_SCALE

    // Diffuse ambient glow behind splash
    const haloGrad = ctx.createRadialGradient(cx, originY, 0, cx, originY, splashR * 7)
    haloGrad.addColorStop(0,   'rgba(96,165,250,0.16)')
    haloGrad.addColorStop(0.45,'rgba(59,130,246,0.05)')
    haloGrad.addColorStop(1,   'transparent')
    ctx.fillStyle = haloGrad
    ctx.beginPath()
    ctx.ellipse(cx, originY, splashR * 7, splashR * 7 * PERSP_SCALE, 0, 0, Math.PI * 2)
    ctx.fill()

    // Raised dome fill (the water column / crown)
    const domeGrad = ctx.createRadialGradient(
      cx, originY - splashRY * 0.5, 0,
      cx, originY, splashR * 1.6
    )
    domeGrad.addColorStop(0,   `rgba(147,197,253,${0.55 + breathe * 0.3})`)
    domeGrad.addColorStop(0.45,'rgba(96,165,250,0.18)')
    domeGrad.addColorStop(1,   'transparent')
    ctx.fillStyle = domeGrad
    ctx.beginPath()
    ctx.ellipse(cx, originY, splashR, splashRY, 0, 0, Math.PI * 2)
    ctx.fill()

    // Rim of the splash
    ctx.beginPath()
    ctx.ellipse(cx, originY, splashR, splashRY, 0, 0, Math.PI * 2)
    ctx.strokeStyle = `rgba(147,197,253,${0.50 + breathe * 0.28})`
    ctx.lineWidth   = 1.5
    ctx.shadowColor = 'rgba(96,165,250,0.8)'
    ctx.shadowBlur  = 14
    ctx.stroke()
    ctx.shadowBlur = 0

    // ── Tight permanent impact rings (always-visible inner rings) ──────────
    // These represent the first waves that never travel far — like in the photo
    ;[10, 22, 38, 58].forEach((r, i) => {
      const innerAlpha = (0.20 - i * 0.04) * (1 + Math.sin(t * 1.8 + i) * 0.2)
      if (innerAlpha <= 0) return
      // Bottom (near)
      ctx.beginPath()
      ctx.ellipse(cx, originY, r, r * PERSP_SCALE, 0, 0, Math.PI)
      ctx.strokeStyle = `rgba(96,165,250,${Math.max(0, innerAlpha * 1.6)})`
      ctx.lineWidth   = Math.max(0.4, 1.1 - i * 0.18)
      ctx.stroke()
      // Top (far)
      ctx.beginPath()
      ctx.ellipse(cx, originY, r, r * PERSP_SCALE, 0, Math.PI, Math.PI * 2)
      ctx.strokeStyle = `rgba(59,130,246,${Math.max(0, innerAlpha * 0.35)})`
      ctx.lineWidth   = 0.5
      ctx.stroke()
    })

    // ── Horizon accent line ────────────────────────────────────────────────
    const horizonY = originY - MAX_R * PERSP_RISE
    const hGrad = ctx.createLinearGradient(0, horizonY, W, horizonY)
    hGrad.addColorStop(0,    'transparent')
    hGrad.addColorStop(0.15, 'rgba(59,130,246,0.04)')
    hGrad.addColorStop(0.5,  'rgba(96,165,250,0.11)')
    hGrad.addColorStop(0.85, 'rgba(59,130,246,0.04)')
    hGrad.addColorStop(1,    'transparent')
    ctx.beginPath()
    ctx.moveTo(0, horizonY)
    ctx.lineTo(W, horizonY)
    ctx.strokeStyle = hGrad
    ctx.lineWidth   = 1
    ctx.stroke()

    // ── Light streaks ──────────────────────────────────────────────────────
    ;[
      { angle: 0.38, alpha: 0.03 },
      { angle: -0.32, alpha: 0.024 },
    ].forEach(({ angle, alpha }) => {
      const len = Math.sqrt(W * W + H * H)
      const cos = Math.cos(angle)
      const sin = Math.sin(angle)
      const grad = ctx.createLinearGradient(
        cx - cos * len / 2, originY - sin * len / 2,
        cx + cos * len / 2, originY + sin * len / 2
      )
      grad.addColorStop(0,    'transparent')
      grad.addColorStop(0.45, `rgba(96,165,250,${alpha})`)
      grad.addColorStop(0.55, `rgba(96,165,250,${alpha})`)
      grad.addColorStop(1,    'transparent')
      ctx.beginPath()
      ctx.strokeStyle = grad
      ctx.lineWidth   = 1
      ctx.moveTo(cx - cos * len / 2, originY - sin * len / 2)
      ctx.lineTo(cx + cos * len / 2, originY + sin * len / 2)
      ctx.stroke()
    })
  })

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      aria-hidden="true"
    />
  )
}

