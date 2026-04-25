import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react'

interface ImageLightboxProps {
  images: Array<string>
  initialIndex?: number
  alt: string
  open: boolean
  onClose: () => void
}

const MIN_SCALE = 1
const MAX_SCALE = 5
const DOUBLE_TAP_MS = 300

export function ImageLightbox({
  images,
  initialIndex = 0,
  alt,
  open,
  onClose,
}: ImageLightboxProps) {
  const [index, setIndex] = useState(initialIndex)
  const [scale, setScale] = useState(1)
  const [tx, setTx] = useState(0)
  const [ty, setTy] = useState(0)
  const [animating, setAnimating] = useState(false)

  const stageRef = useRef<HTMLDivElement | null>(null)
  const imgRef = useRef<HTMLImageElement | null>(null)
  const dragState = useRef<{
    active: boolean
    startX: number
    startY: number
    baseTx: number
    baseTy: number
  }>({ active: false, startX: 0, startY: 0, baseTx: 0, baseTy: 0 })
  const pinchState = useRef<{
    active: boolean
    startDist: number
    startScale: number
    centerX: number
    centerY: number
    baseTx: number
    baseTy: number
  } | null>(null)
  const lastTap = useRef<{ time: number; x: number; y: number } | null>(null)

  const reset = useCallback(() => {
    setAnimating(true)
    setScale(1)
    setTx(0)
    setTy(0)
  }, [])

  useEffect(() => {
    if (open) {
      setIndex(initialIndex)
      setScale(1)
      setTx(0)
      setTy(0)
    }
  }, [open, initialIndex])

  const hasMany = images.length > 1

  const next = useCallback(() => {
    if (!hasMany) return
    setIndex((i) => (i + 1) % images.length)
    setAnimating(true)
    setScale(1)
    setTx(0)
    setTy(0)
  }, [hasMany, images.length])

  const prev = useCallback(() => {
    if (!hasMany) return
    setIndex((i) => (i - 1 + images.length) % images.length)
    setAnimating(true)
    setScale(1)
    setTx(0)
    setTy(0)
  }, [hasMany, images.length])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      else if (e.key === 'ArrowRight') next()
      else if (e.key === 'ArrowLeft') prev()
      else if (e.key === '0' || e.key.toLowerCase() === 'r') reset()
      else if (e.key === '+' || e.key === '=') {
        setAnimating(true)
        setScale((s) => Math.min(MAX_SCALE, s + 0.5))
      } else if (e.key === '-' || e.key === '_') {
        setAnimating(true)
        setScale((s) => {
          const ns = Math.max(MIN_SCALE, s - 0.5)
          if (ns <= 1) {
            setTx(0)
            setTy(0)
          }
          return ns
        })
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, next, prev, onClose, reset])

  useEffect(() => {
    if (!open) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prevOverflow
    }
  }, [open])

  useLayoutEffect(() => {
    const stage = stageRef.current
    if (!stage || !open) return

    const clamp = (nextScale: number, nextTx: number, nextTy: number) => {
      const img = imgRef.current
      if (!img) return { x: nextTx, y: nextTy }
      const rect = stage.getBoundingClientRect()
      const baseW = img.clientWidth
      const baseH = img.clientHeight
      const scaledW = baseW * nextScale
      const scaledH = baseH * nextScale
      const maxX = Math.max(0, (scaledW - rect.width) / 2)
      const maxY = Math.max(0, (scaledH - rect.height) / 2)
      return {
        x: Math.max(-maxX, Math.min(maxX, nextTx)),
        y: Math.max(-maxY, Math.min(maxY, nextTy)),
      }
    }

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault()
      const rect = stage.getBoundingClientRect()
      const cx = e.clientX - rect.left - rect.width / 2
      const cy = e.clientY - rect.top - rect.height / 2
      const zoomFactor = Math.exp(-e.deltaY * 0.0025)
      setAnimating(false)
      setScale((prevScale) => {
        const newScale = Math.max(
          MIN_SCALE,
          Math.min(MAX_SCALE, prevScale * zoomFactor),
        )
        const ratio = newScale / prevScale
        setTx((prevTx) => {
          const nextTx = cx - (cx - prevTx) * ratio
          return clamp(newScale, nextTx, 0).x
        })
        setTy((prevTy) => {
          const nextTy = cy - (cy - prevTy) * ratio
          return clamp(newScale, 0, nextTy).y
        })
        if (newScale <= 1) {
          setTx(0)
          setTy(0)
        }
        return newScale
      })
    }

    stage.addEventListener('wheel', handleWheel, { passive: false })
    return () => {
      stage.removeEventListener('wheel', handleWheel)
    }
  }, [open, index])

  const clampOffsets = (
    nextScale: number,
    nextTx: number,
    nextTy: number,
  ) => {
    const stage = stageRef.current
    const img = imgRef.current
    if (!stage || !img) return { x: nextTx, y: nextTy }
    const rect = stage.getBoundingClientRect()
    const scaledW = img.clientWidth * nextScale
    const scaledH = img.clientHeight * nextScale
    const maxX = Math.max(0, (scaledW - rect.width) / 2)
    const maxY = Math.max(0, (scaledH - rect.height) / 2)
    return {
      x: Math.max(-maxX, Math.min(maxX, nextTx)),
      y: Math.max(-maxY, Math.min(maxY, nextTy)),
    }
  }

  const onPointerDown = (e: React.PointerEvent) => {
    if (scale <= 1) return
    if (e.pointerType === 'touch' && pinchState.current?.active) return
    ;(e.target as Element).setPointerCapture?.(e.pointerId)
    dragState.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      baseTx: tx,
      baseTy: ty,
    }
    setAnimating(false)
  }

  const onPointerMove = (e: React.PointerEvent) => {
    if (!dragState.current.active) return
    const dx = e.clientX - dragState.current.startX
    const dy = e.clientY - dragState.current.startY
    const clamped = clampOffsets(
      scale,
      dragState.current.baseTx + dx,
      dragState.current.baseTy + dy,
    )
    setTx(clamped.x)
    setTy(clamped.y)
  }

  const endDrag = () => {
    dragState.current.active = false
  }

  const touchesRef = useRef<Map<number, { x: number; y: number }>>(new Map())

  const onTouchStart = (e: React.TouchEvent) => {
    for (let i = 0; i < e.touches.length; i++) {
      const t = e.touches[i]
      touchesRef.current.set(t.identifier, { x: t.clientX, y: t.clientY })
    }

    if (e.touches.length === 2) {
      const stage = stageRef.current
      if (!stage) return
      const rect = stage.getBoundingClientRect()
      const [a, b] = [e.touches[0], e.touches[1]]
      const dx = a.clientX - b.clientX
      const dy = a.clientY - b.clientY
      const dist = Math.hypot(dx, dy)
      const centerX = (a.clientX + b.clientX) / 2 - rect.left - rect.width / 2
      const centerY = (a.clientY + b.clientY) / 2 - rect.top - rect.height / 2
      pinchState.current = {
        active: true,
        startDist: dist,
        startScale: scale,
        centerX,
        centerY,
        baseTx: tx,
        baseTy: ty,
      }
      dragState.current.active = false
      setAnimating(false)
    } else if (e.touches.length === 1 && scale <= 1) {
      const now = Date.now()
      const t = e.touches[0]
      const tap = lastTap.current
      if (
        tap &&
        now - tap.time < DOUBLE_TAP_MS &&
        Math.hypot(t.clientX - tap.x, t.clientY - tap.y) < 30
      ) {
        const stage = stageRef.current
        if (stage) {
          const rect = stage.getBoundingClientRect()
          const cx = t.clientX - rect.left - rect.width / 2
          const cy = t.clientY - rect.top - rect.height / 2
          setAnimating(true)
          const newScale = 2.5
          const ratio = newScale
          const clamped = clampOffsets(newScale, -cx * (ratio - 1) / ratio, -cy * (ratio - 1) / ratio)
          setScale(newScale)
          setTx(clamped.x)
          setTy(clamped.y)
        }
        lastTap.current = null
      } else {
        lastTap.current = { time: now, x: t.clientX, y: t.clientY }
      }
    }
  }

  const onTouchMove = (e: React.TouchEvent) => {
    if (pinchState.current?.active && e.touches.length === 2) {
      e.preventDefault()
      const [a, b] = [e.touches[0], e.touches[1]]
      const dx = a.clientX - b.clientX
      const dy = a.clientY - b.clientY
      const dist = Math.hypot(dx, dy)
      const { startDist, startScale, centerX, centerY, baseTx, baseTy } =
        pinchState.current
      const newScale = Math.max(
        MIN_SCALE,
        Math.min(MAX_SCALE, startScale * (dist / startDist)),
      )
      const ratio = newScale / startScale
      const nextTx = centerX - (centerX - baseTx) * ratio
      const nextTy = centerY - (centerY - baseTy) * ratio
      const clamped = clampOffsets(newScale, nextTx, nextTy)
      setScale(newScale)
      setTx(clamped.x)
      setTy(clamped.y)
    } else if (
      e.touches.length === 1 &&
      scale > 1 &&
      !pinchState.current?.active
    ) {
      e.preventDefault()
      const t = e.touches[0]
      const stored = touchesRef.current.get(t.identifier)
      if (!stored) return
      if (!dragState.current.active) {
        dragState.current = {
          active: true,
          startX: t.clientX,
          startY: t.clientY,
          baseTx: tx,
          baseTy: ty,
        }
        return
      }
      const dx = t.clientX - dragState.current.startX
      const dy = t.clientY - dragState.current.startY
      const clamped = clampOffsets(
        scale,
        dragState.current.baseTx + dx,
        dragState.current.baseTy + dy,
      )
      setTx(clamped.x)
      setTy(clamped.y)
    }
  }

  const onTouchEnd = (e: React.TouchEvent) => {
    for (let i = 0; i < e.changedTouches.length; i++) {
      touchesRef.current.delete(e.changedTouches[i].identifier)
    }
    if (e.touches.length < 2 && pinchState.current) {
      pinchState.current = null
      if (scale < 1.02) {
        setAnimating(true)
        setScale(1)
        setTx(0)
        setTy(0)
      }
    }
    if (e.touches.length === 0) {
      dragState.current.active = false
    }
  }

  const onImageClick = (e: React.MouseEvent) => {
    e.stopPropagation()
  }

  const onBackdropClick = () => {
    onClose()
  }

  const zoomIn = () => {
    setAnimating(true)
    setScale((s) => Math.min(MAX_SCALE, s + 0.5))
  }

  const zoomOut = () => {
    setAnimating(true)
    setScale((s) => {
      const ns = Math.max(MIN_SCALE, s - 0.5)
      if (ns <= 1) {
        setTx(0)
        setTy(0)
      }
      return ns
    })
  }

  if (!open) return null

  const transformStyle = {
    transform: `translate3d(${tx}px, ${ty}px, 0) scale(${scale})`,
    transition: animating ? 'transform 200ms ease-out' : 'none',
    cursor: scale > 1 ? (dragState.current.active ? 'grabbing' : 'grab') : 'zoom-in',
    touchAction: 'none' as const,
    willChange: 'transform' as const,
  }

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={`${alt} image viewer`}
      onClick={onBackdropClick}
    >
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation()
          onClose()
        }}
        aria-label="Close image viewer"
        className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white ring-1 ring-white/30 transition hover:bg-white/20 hover:scale-105"
      >
        <svg
          viewBox="0 0 24 24"
          className="h-5 w-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
        >
          <path d="M6 6l12 12M18 6l-12 12" />
        </svg>
      </button>

      <div
        className="absolute left-1/2 bottom-5 z-10 flex -translate-x-1/2 items-center gap-2 rounded-full bg-white/10 px-2 py-2 ring-1 ring-white/20 backdrop-blur"
        onClick={(e) => e.stopPropagation()}
      >
        <IconButton
          onClick={zoomOut}
          disabled={scale <= MIN_SCALE + 0.001}
          label="Zoom out"
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
            <circle cx="11" cy="11" r="7" />
            <path d="M8 11h6M20.5 20.5l-4.2-4.2" />
          </svg>
        </IconButton>
        <button
          type="button"
          onClick={reset}
          className="rounded-full px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-white ring-1 ring-white/20 transition hover:bg-white/10"
        >
          {Math.round(scale * 100)}%
        </button>
        <IconButton
          onClick={zoomIn}
          disabled={scale >= MAX_SCALE - 0.001}
          label="Zoom in"
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
            <circle cx="11" cy="11" r="7" />
            <path d="M8 11h6M11 8v6M20.5 20.5l-4.2-4.2" />
          </svg>
        </IconButton>
      </div>

      {hasMany && (
        <>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              prev()
            }}
            aria-label="Previous image"
            className="absolute left-3 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white ring-1 ring-white/30 transition hover:bg-white/20 hover:scale-105 md:left-6"
          >
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              next()
            }}
            aria-label="Next image"
            className="absolute right-3 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white ring-1 ring-white/30 transition hover:bg-white/20 hover:scale-105 md:right-6"
          >
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 6l6 6-6 6" />
            </svg>
          </button>
          <div
            className="absolute top-4 left-1/2 z-10 -translate-x-1/2 rounded-full bg-white/10 px-3 py-1 text-xs font-bold text-white ring-1 ring-white/20"
            aria-live="polite"
          >
            {index + 1} / {images.length}
          </div>
        </>
      )}

      <div
        ref={stageRef}
        className="relative flex h-full w-full items-center justify-center overflow-hidden"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onPointerLeave={endDrag}
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
        onTouchCancel={onTouchEnd}
        onClick={(e) => e.stopPropagation()}
      >
        <img
          ref={imgRef}
          key={images[index]}
          src={images[index]}
          alt={alt}
          draggable={false}
          onLoad={() => setAnimating(false)}
          onDoubleClick={(e) => {
            e.stopPropagation()
            if (scale > 1) {
              reset()
            } else {
              const stage = stageRef.current
              if (!stage) return
              const rect = stage.getBoundingClientRect()
              const cx = e.clientX - rect.left - rect.width / 2
              const cy = e.clientY - rect.top - rect.height / 2
              const newScale = 2.5
              const clamped = clampOffsets(
                newScale,
                -cx * (newScale - 1) / newScale,
                -cy * (newScale - 1) / newScale,
              )
              setAnimating(true)
              setScale(newScale)
              setTx(clamped.x)
              setTy(clamped.y)
            }
          }}
          onClick={onImageClick}
          style={transformStyle}
          className="max-h-[92vh] max-w-[94vw] select-none object-contain shadow-2xl"
        />
      </div>
    </div>
  )
}

function IconButton({
  children,
  onClick,
  disabled,
  label,
}: {
  children: React.ReactNode
  onClick: () => void
  disabled?: boolean
  label: string
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      className="flex h-9 w-9 items-center justify-center rounded-full text-white transition hover:bg-white/15 disabled:cursor-not-allowed disabled:opacity-40"
    >
      {children}
    </button>
  )
}
