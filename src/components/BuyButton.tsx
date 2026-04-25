import { useEffect, useState } from 'react'
import { createCheckoutSession, getStripeEnabled } from '@/lib/stripe'

export function BuyButton({
  productId,
  variantId,
  className = '',
  label = 'Add to splash bag',
}: {
  productId: number
  variantId?: string
  className?: string
  label?: string
}) {
  const [loading, setLoading] = useState(false)
  const [stripeEnabled, setStripeEnabled] = useState<boolean | null>(null)

  useEffect(() => {
    getStripeEnabled().then(setStripeEnabled)
  }, [])

  const handleClick = async () => {
    setLoading(true)
    try {
      const url = await createCheckoutSession({
        data: { productId, variantId },
      })
      if (url) {
        window.location.href = url
      }
    } catch (error) {
      console.error('Checkout error:', error)
      setLoading(false)
    }
  }

  const base =
    'inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 font-semibold shadow-[0_10px_30px_-12px_rgba(236,72,153,0.6)] transition-transform active:scale-[0.98]'

  if (stripeEnabled === false) {
    return (
      <button
        disabled
        className={`${base} bg-slate-200 text-slate-500 cursor-not-allowed shadow-none ${className}`}
        title="Checkout is not available"
      >
        Checkout Unavailable
      </button>
    )
  }

  return (
    <button
      onClick={handleClick}
      disabled={loading || stripeEnabled === null}
      className={`${base} bg-gradient-to-r from-pink-500 via-fuchsia-500 to-sky-400 text-white hover:shadow-[0_14px_36px_-10px_rgba(236,72,153,0.7)] disabled:opacity-70 disabled:cursor-wait ${className}`}
    >
      {loading ? (
        <>
          <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-white/60 border-t-white" />
          Making waves…
        </>
      ) : (
        <>
          <span aria-hidden>🌊</span>
          {label}
        </>
      )}
    </button>
  )
}
