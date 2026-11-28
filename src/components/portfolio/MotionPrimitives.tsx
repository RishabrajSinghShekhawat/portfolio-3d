import { ReactNode, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'

export function CinematicLoader() {
  const [visible, setVisible] = useState(true)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (reduceMotion) {
      setVisible(false)
      return
    }
    const timer = setTimeout(() => setVisible(false), 780)
    return () => clearTimeout(timer)
  }, [reduceMotion])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#050811] pointer-events-none select-none"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col items-center gap-4"
          >
            <div className="w-14 h-14 rounded-2xl border border-teal-400/40 bg-slate-950/90 flex items-center justify-center font-display font-bold text-xl tracking-wider text-teal-300 shadow-[0_0_32px_rgba(45,212,191,0.22)]">
              RS
            </div>
            <div className="font-mono text-[11px] uppercase tracking-[0.28em] text-slate-400">
              Rishab Shekhawat &bull; Portfolio
            </div>
            <motion.div
              className="w-32 h-[1px] bg-gradient-to-r from-transparent via-teal-400 to-transparent"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.65, ease: 'easeOut' }}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export function SubtleCursorHalo() {
  const [enabled, setEnabled] = useState(false)
  const ringRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!fine || reduced) return

    setEnabled(true)
    let targetX = -100
    let targetY = -100
    let currentX = -100
    let currentY = -100
    let rafId = 0

    const onMove = (e: PointerEvent) => {
      targetX = e.clientX
      targetY = e.clientY
    }

    const tick = () => {
      currentX += (targetX - currentX) * 0.16
      currentY += (targetY - currentY) * 0.16
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${currentX - 16}px, ${currentY - 16}px, 0)`
      }
      rafId = requestAnimationFrame(tick)
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    rafId = requestAnimationFrame(tick)

    return () => {
      window.removeEventListener('pointermove', onMove)
      cancelAnimationFrame(rafId)
    }
  }, [])

  if (!enabled) return null

  return (
    <div
      ref={ringRef}
      aria-hidden
      className="fixed top-0 left-0 z-50 w-8 h-8 rounded-full border border-teal-300/35 pointer-events-none hidden md:block transition-opacity duration-300"
      style={{ mixBlendMode: 'screen' }}
    />
  )
}

export function TiltCard({
  children,
  className = '',
}: {
  children: ReactNode
  className?: string
}) {
  const cardRef = useRef<HTMLDivElement>(null)
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, hovered: false })
  const reduceMotion = useReducedMotion()

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduceMotion || e.pointerType !== 'mouse' || !cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width
    const py = (e.clientY - rect.top) / rect.height
    setTilt({
      rx: (0.5 - py) * 6,
      ry: (px - 0.5) * 6,
      gx: px * 100,
      gy: py * 100,
      hovered: true,
    })
  }

  const handleLeave = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, hovered: false })
  }

  return (
    <div
      ref={cardRef}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={{
        transform: `perspective(950px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        transition: tilt.hovered ? 'transform 120ms ease-out' : 'transform 420ms ease-out',
      }}
      className={`relative overflow-hidden ${className}`}
    >
      {/* Subtle Ambient Light Reflection Tracking Cursor */}
      {tilt.hovered && !reduceMotion && (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-60 transition-opacity duration-300"
          style={{
            background: `radial-gradient(420px circle at ${tilt.gx}% ${tilt.gy}%, rgba(94, 234, 212, 0.11), transparent 55%)`,
          }}
        />
      )}
      {children}
    </div>
  )
}

export function MagneticButton({
  children,
  onClick,
  href,
  download,
  className = '',
}: {
  children: ReactNode
  onClick?: () => void
  href?: string
  download?: string
  className?: string
}) {
  const [offset, setOffset] = useState({ x: 0, y: 0 })
  const reduceMotion = useReducedMotion()

  const handleMove = (e: React.PointerEvent<HTMLElement>) => {
    if (reduceMotion || e.pointerType !== 'mouse') return
    const rect = e.currentTarget.getBoundingClientRect()
    setOffset({
      x: (e.clientX - (rect.left + rect.width / 2)) * 0.18,
      y: (e.clientY - (rect.top + rect.height / 2)) * 0.18,
    })
  }

  const handleLeave = () => setOffset({ x: 0, y: 0 })

  const motionProps = {
    animate: { x: offset.x, y: offset.y },
    transition: { type: 'spring' as const, stiffness: 260, damping: 20 },
    onPointerMove: handleMove,
    onPointerLeave: handleLeave,
    whileTap: { scale: 0.98 },
  }

  if (href) {
    return (
      <motion.a
        href={href}
        download={download}
        target={download ? '_blank' : undefined}
        rel={download ? 'noreferrer' : undefined}
        className={className}
        {...motionProps}
      >
        {children}
      </motion.a>
    )
  }

  return (
    <motion.button type="button" onClick={onClick} className={className} {...motionProps}>
      {children}
    </motion.button>
  )
}

export function SectionHeading({
  chapter,
  title,
  subtitle,
}: {
  chapter: string
  title: string
  subtitle?: string
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="mb-10 max-w-3xl"
    >
      <div className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.22em] uppercase text-teal-300/90 mb-2.5">
        <span className="w-5 h-[1px] bg-teal-400/70" />
        <span>{chapter}</span>
      </div>
      <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.65rem] text-slate-100 tracking-tight leading-[1.12]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-[15px] sm:text-base text-slate-300/90 leading-relaxed">
          {subtitle}
        </p>
      )}
    </motion.div>
  )
}
