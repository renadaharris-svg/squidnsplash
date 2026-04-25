import { Link, createFileRoute, useNavigate } from '@tanstack/react-router'
import { useState } from 'react'
import { z } from 'zod'
import products, { findVariant } from '@/data/products'
import { BuyButton } from '@/components/BuyButton'
import { ImageLightbox } from '@/components/ImageLightbox'

const searchSchema = z.object({
  variant: z.string().optional(),
})

export const Route = createFileRoute('/products/$productId')({
  component: RouteComponent,
  validateSearch: searchSchema,
  loader: async ({ params }) => {
    const product = products.find(
      (product) => product.id === +params.productId,
    )
    if (!product) {
      throw new Error('Product not found')
    }
    return product
  },
})

function RouteComponent() {
  const product = Route.useLoaderData()
  const search = Route.useSearch()
  const navigate = useNavigate()

  const initial = findVariant(product, search.variant)
  const [variantId, setVariantId] = useState(initial.id)
  const variant = findVariant(product, variantId)
  const [activeImage, setActiveImage] = useState(variant.image)
  const gallery = variant.gallery ?? [variant.image]
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const activeIndex = Math.max(0, gallery.indexOf(activeImage))

  const pickVariant = (id: string) => {
    setVariantId(id)
    const v = findVariant(product, id)
    setActiveImage(v.image)
    navigate({
      to: '/products/$productId',
      params: { productId: product.id.toString() },
      search: { variant: id },
      replace: true,
    })
  }

  const audienceTone =
    product.audience === 'girls'
      ? 'from-pink-100 via-fuchsia-100 to-sky-100'
      : 'from-slate-100 via-sky-100 to-slate-200'

  return (
    <main className="mx-auto max-w-7xl px-5 py-10 md:py-14">
      <Link
        to="/"
        className="inline-flex items-center gap-1 text-sm font-bold text-slate-700 hover:text-pink-600 transition"
      >
        ← Back to all caps
      </Link>

      <div className="mt-6 grid gap-10 md:grid-cols-2">
        <div>
          <div
            className={`group relative aspect-square overflow-hidden rounded-[32px] bg-gradient-to-br ${audienceTone} ring-1 ring-slate-200 shadow-xl`}
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              aria-label="Open image viewer to zoom"
              className="absolute inset-0 z-10 block h-full w-full cursor-zoom-in"
            >
              <img
                key={activeImage}
                src={activeImage}
                alt={`${product.name} — ${variant.name}`}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
              />
            </button>
            <div className="pointer-events-none absolute left-4 top-4 z-20">
              <span className="rounded-full bg-white/90 px-3 py-1 text-xs font-bold uppercase tracking-wider text-pink-600">
                {product.audience === 'girls' ? 'Girl Cap' : 'Boy Cap'}
              </span>
            </div>
            <div className="pointer-events-none absolute right-4 bottom-4 z-20 flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1.5 text-xs font-bold text-slate-700 opacity-0 transition group-hover:opacity-100">
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
                <circle cx="11" cy="11" r="7" />
                <path d="M8 11h6M11 8v6M20.5 20.5l-4.2-4.2" />
              </svg>
              Tap to zoom
            </div>
          </div>
          {gallery.length > 1 && (
            <div className="mt-4 grid grid-cols-4 gap-3">
              {gallery.map((img) => (
                <button
                  key={img}
                  type="button"
                  onClick={() => setActiveImage(img)}
                  className={`aspect-square overflow-hidden rounded-2xl ring-2 transition ${
                    activeImage === img
                      ? 'ring-pink-500'
                      : 'ring-transparent hover:ring-slate-300'
                  }`}
                >
                  <img src={img} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}

          <div className="mt-6 overflow-hidden rounded-[32px] ring-1 ring-slate-200 shadow-xl bg-slate-900">
            <video
              src="/videos/product-demo.mp4"
              controls
              playsInline
              preload="metadata"
              className="block h-full w-full"
            >
              Your browser does not support embedded video.
            </video>
          </div>
        </div>

        <div>
          <div className="text-xs font-bold uppercase tracking-[0.2em] text-pink-600">
            {product.tagline}
          </div>
          <h1
            className="mt-2 text-3xl md:text-4xl font-black tracking-tight"
            style={{ fontFamily: "'Fredoka', sans-serif" }}
          >
            {product.name}
          </h1>
          <div className="mt-1 text-sm text-slate-600">
            {variant.colorLabel} · {variant.hairLabel} · {variant.hairLength}
          </div>

          <div className="mt-4 flex items-center gap-3">
            <div className="text-3xl font-black text-slate-900">
              ${product.price}
            </div>
            <span className="rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-bold text-emerald-700">
              Free US shipping on 2+
            </span>
          </div>

          <p className="mt-5 text-slate-700 leading-relaxed">
            {product.description}
          </p>

          <div className="mt-6">
            <div className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-500">
              Choose your style
            </div>
            <div className="flex flex-wrap gap-3">
              {product.variants.map((v) => {
                const active = v.id === variantId
                return (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => pickVariant(v.id)}
                    className={`flex items-center gap-3 rounded-2xl border-2 px-3 py-2 text-left transition ${
                      active
                        ? 'border-pink-500 bg-pink-50'
                        : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                    aria-pressed={active}
                  >
                    <span
                      aria-hidden
                      className="h-10 w-10 rounded-xl ring-1 ring-slate-300"
                      style={{ background: v.swatch }}
                    />
                    <span>
                      <span className="block text-sm font-bold text-slate-900">
                        {v.name}
                      </span>
                      <span className="block text-xs text-slate-600">
                        {v.hairLabel} · {v.hairLength}
                      </span>
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          <div className="mt-7">
            <BuyButton
              productId={product.id}
              variantId={variant.id}
              label="Add to splash bag"
            />
            <p className="mt-3 text-xs text-slate-500">
              Checkout is secured by Stripe. Adult supervision is always
              recommended around water.
            </p>
          </div>

          <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-5">
            <div className="font-extrabold text-slate-900">Highlights</div>
            <ul className="mt-3 space-y-2 text-sm text-slate-700">
              {product.highlights.map((h) => (
                <li key={h} className="flex gap-2">
                  <span className="mt-0.5 inline-flex h-5 w-5 flex-none items-center justify-center rounded-full bg-pink-100 text-[11px] font-bold text-pink-700">
                    ✓
                  </span>
                  {h}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <SpecCard label="Material" value={product.material} />
            <SpecCard label="Hair" value={product.hairType} />
            <SpecCard label="Ages" value={product.ageRange} />
            <SpecCard label="Care" value={product.care.join(' · ')} />
          </div>
        </div>
      </div>

      <ImageLightbox
        open={lightboxOpen}
        images={gallery}
        initialIndex={activeIndex}
        alt={`${product.name} — ${variant.name}`}
        onClose={() => setLightboxOpen(false)}
      />
    </main>
  )
}

function SpecCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4">
      <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-pink-600">
        {label}
      </div>
      <div className="mt-1 text-sm text-slate-700">{value}</div>
    </div>
  )
}
