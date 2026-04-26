import { Link, createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import products from '@/data/products'
import type { Product, ProductVariant } from '@/data/products'

export const Route = createFileRoute('/')({
  component: Home,
})

function Home() {
  return (
    <main className="overflow-x-hidden">
      <Hero />
      <TrustBar />
      <ProductShowcase />
      <AudienceBand />
      <ParentTrust />
      <HowItWorks />
      <CareBand />
      <Faq />
      <CtaBand />
    </main>
  )
}

function Hero() {
  return (
    <section className="relative pt-10 pb-16 md:pt-16 md:pb-24">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-sky-100 via-pink-50 to-white" />
      <div className="absolute inset-0 -z-10 pattern-wave opacity-60" />
      <div className="bubble h-24 w-24 left-[8%] top-[18%] opacity-60" />
      <div className="bubble h-10 w-10 left-[18%] top-[48%] opacity-70" />
      <div className="bubble h-16 w-16 right-[10%] top-[30%] opacity-60" />
      <div className="bubble h-6 w-6 right-[22%] top-[60%] opacity-70" />

      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 md:grid-cols-2">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-pink-200 bg-white/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-pink-600 shadow-sm">
            <span aria-hidden>✨</span> 2-in-1 Swim Cap + Play Hair
          </span>
          <h1
            className="mt-5 text-4xl md:text-6xl font-black leading-[1.05] tracking-tight text-slate-900"
            style={{ fontFamily: "'Fredoka', sans-serif" }}
          >
            SquidnSplash Swim Caps:{' '}
            <span className="bg-gradient-to-r from-pink-500 via-fuchsia-500 to-sky-500 bg-clip-text text-transparent">
              The Must-Have Summer Accessory
            </span>{' '}
            for Kids
          </h1>
          <p className="mt-5 max-w-xl text-lg text-slate-700">
            A fun swim cap with attached play hair that lets kids show their
            personality while enjoying pool days, splash play, and summer
            adventures. Full splash effect — hair stays dry for splash
            activities and above-water play. Underwater play is acceptable for
            cosplay!
          </p>
          <p className="mt-3 text-sm font-semibold uppercase tracking-[0.2em] text-sky-600">
            What adventure will you choose?
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href="#shop"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-pink-500 via-fuchsia-500 to-sky-500 px-6 py-3 font-bold text-white shadow-[0_14px_36px_-10px_rgba(236,72,153,0.7)] hover:brightness-110 transition"
            >
              🛍️ Shop Summer Caps
            </a>
            <a
              href="#girls"
              className="inline-flex items-center gap-2 rounded-full border-2 border-pink-300 bg-white px-5 py-3 font-bold text-pink-600 hover:bg-pink-50 transition"
            >
              Find Your Style
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-5 text-xs font-semibold text-slate-600">
            <Badge emoji="💧" label="Waterproof inner layer" />
            <Badge emoji="🎀" label="Style it your way" />
            <Badge emoji="🧒" label="Ages 3 and up" />
            <Badge emoji="🧵" label="Adjustable strap" />
          </div>
        </div>

        <div className="relative">
          <div className="relative mx-auto aspect-square w-full max-w-md">
            <div className="absolute inset-0 rounded-[40%_60%_55%_45%/55%_40%_60%_45%] bg-gradient-to-br from-pink-200 via-fuchsia-200 to-sky-200 blur-2xl opacity-80" />
            <img
              src="/hero-splash.png"
              alt="Kid smiling in a pink SquidnSplash swim cap with pink play hair"
              className="hero-shadow relative rounded-[32px] object-cover w-full h-full animate-float-soft"
            />
            <div className="absolute -bottom-6 -left-6 rounded-2xl bg-white px-4 py-3 shadow-xl rotate-[-6deg]">
              <div className="text-xs uppercase tracking-widest text-pink-500 font-bold">
                Full splash effect
              </div>
              <div className="text-sm font-extrabold text-slate-900">
                Hair stays dry 💦
              </div>
            </div>
            <div className="absolute -top-6 -right-4 rounded-2xl bg-gradient-to-br from-pink-500 to-sky-500 px-4 py-3 shadow-xl rotate-[5deg] text-white">
              <div className="text-[11px] uppercase tracking-widest font-bold">
                Cosplay-ready
              </div>
              <div className="text-sm font-extrabold">
                Dive in character
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Badge({ emoji, label }: { emoji: string; label: string }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-3 py-1.5">
      <span aria-hidden className="text-base leading-none">
        {emoji}
      </span>
      {label}
    </span>
  )
}

function TrustBar() {
  const items = [
    { emoji: '✔️', label: 'Tear Resistant' },
    { emoji: '💧', label: 'Waterproof' },
    { emoji: '😊', label: 'Parent Approved' },
    { emoji: '💗', label: 'Comfortable' },
    { emoji: '🎨', label: 'Cut · Curl · Style' },
  ]
  return (
    <section className="border-y border-pink-100 bg-white">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-10 gap-y-4 px-5 py-5 text-sm font-bold text-slate-700">
        {items.map((i) => (
          <div key={i.label} className="flex items-center gap-2">
            <span aria-hidden className="text-lg">
              {i.emoji}
            </span>
            {i.label}
          </div>
        ))}
      </div>
    </section>
  )
}

function ProductShowcase() {
  return (
    <section id="shop" className="mx-auto max-w-7xl px-5 py-16 md:py-24">
      <div className="text-center">
        <span className="inline-block rounded-full bg-pink-100 px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-pink-700">
          Shop the Splash
        </span>
        <h2
          className="mt-3 text-3xl md:text-5xl font-black tracking-tight"
          style={{ fontFamily: "'Fredoka', sans-serif" }}
        >
          Two products. Four personalities. Endless fun.
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-slate-600">
          Every SquidnSplash cap is a 2-in-1: a polyurethane swim cap with a
          waterproof inner layer plus attached play hair for full dress-up
          pool energy.
        </p>
      </div>

      <div className="mt-12 grid gap-10 md:grid-cols-2">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  )
}

function ProductCard({ product }: { product: Product }) {
  const [variant, setVariant] = useState<ProductVariant>(product.variants[0])
  const anchorId = product.audience === 'girls' ? 'girls' : 'boys'
  const toneClass =
    product.audience === 'girls'
      ? 'from-pink-200 via-fuchsia-200 to-rose-200'
      : 'from-slate-800 via-slate-700 to-sky-800'
  const textClass =
    product.audience === 'girls' ? 'text-slate-900' : 'text-white'
  const subtextClass =
    product.audience === 'girls' ? 'text-slate-700' : 'text-white/80'

  return (
    <div
      id={anchorId}
      className="group overflow-hidden rounded-[32px] bg-white shadow-xl ring-1 ring-slate-100 transition hover:-translate-y-1 hover:shadow-2xl"
    >
      <div
        className={`relative aspect-[4/3] bg-gradient-to-br ${toneClass}`}
      >
        <img
          src={variant.image}
          alt={`${product.name} — ${variant.name}`}
          className="h-full w-full object-cover object-center"
        />
        <div className="absolute left-4 top-4">
          <span className={`rounded-full bg-white/90 px-3 py-1 text-xs font-bold uppercase tracking-wider ${product.audience === 'girls' ? 'text-pink-600' : 'text-slate-900'}`}>
            {product.audience === 'girls' ? 'Girl Cap' : 'Boy Cap'}
          </span>
        </div>
        <div className="absolute right-4 top-4">
          <span className="rounded-full bg-slate-900/80 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white backdrop-blur">
            ${product.price}
          </span>
        </div>
        <div className={`absolute inset-x-0 bottom-0 px-5 pb-4 pt-10 bg-gradient-to-t from-black/50 to-transparent`}>
          <div className={`font-bold ${textClass} text-lg drop-shadow`}>
            {variant.name}
          </div>
          <div className={`text-xs ${subtextClass} drop-shadow`}>
            {variant.colorLabel} · {variant.hairLabel} · {variant.hairLength}
          </div>
        </div>
      </div>

      <div className="p-6">
        <h3
          className="text-2xl font-black tracking-tight"
          style={{ fontFamily: "'Fredoka', sans-serif" }}
        >
          {product.name}
        </h3>
        <p className="mt-1 text-sm font-semibold text-pink-600">
          {product.tagline}
        </p>
        <p className="mt-3 text-slate-700">{product.shortDescription}</p>

        <div className="mt-5">
          <div className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-500">
            Pick a style
          </div>
          <div className="flex flex-wrap gap-2">
            {product.variants.map((v) => {
              const active = v.id === variant.id
              return (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => setVariant(v)}
                  className={`flex items-center gap-2 rounded-full border-2 px-3 py-1.5 text-sm font-semibold transition ${
                    active
                      ? 'border-pink-500 bg-pink-50 text-pink-700'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                  }`}
                  aria-pressed={active}
                >
                  <span
                    aria-hidden
                    className="h-4 w-4 rounded-full ring-1 ring-slate-300"
                    style={{ background: v.swatch }}
                  />
                  {v.name}
                </button>
              )
            })}
          </div>
        </div>

        <div className="mt-6 flex items-center justify-between">
          <Link
            to="/products/$productId"
            params={{ productId: product.id.toString() }}
            search={{ variant: variant.id }}
            className="inline-flex items-center gap-1 text-sm font-bold text-slate-900 hover:text-pink-600 transition"
          >
            See the details →
          </Link>
          <Link
            to="/products/$productId"
            params={{ productId: product.id.toString() }}
            search={{ variant: variant.id }}
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-pink-500 via-fuchsia-500 to-sky-500 px-5 py-2.5 text-sm font-bold text-white shadow-md hover:shadow-lg transition"
          >
            Shop {product.audience === 'girls' ? 'Girl' : 'Boy'} Caps
          </Link>
        </div>
      </div>
    </div>
  )
}

function AudienceBand() {
  return (
    <section className="bg-gradient-to-br from-pink-50 via-white to-sky-50 py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-5 grid gap-10 md:grid-cols-3">
        <AudienceCard
          tone="pink"
          emoji="🎀"
          title="Girl Caps"
          subtitle="Fun, Colorful, and Made to Shine"
          copy="Designed for kids who love bright colors, creativity, and playful style. Vibrant caps with attached play hair create a dress-up inspired swim look perfect for pool days, birthdays, vacations, and summer photos."
          themes={[
            'Pink cap with playful pink hair',
            'Rainbow cap with colorful hair',
            'Mermaid-inspired cap with long flowing play hair',
            'Bright summer cap with bold, vibrant colors',
          ]}
          ctaLabel="Explore Girl Caps"
          ctaHref="#girls"
        />
        <AudienceCard
          tone="ocean"
          emoji="🌊"
          title="Boy Caps"
          subtitle="Cool, Bold, and Ready for Adventure"
          copy="SquidnSplash boy caps bring energy and personality to swim time. Cool cap colors, bold loc-style play hair, and ocean-inspired designs — ideal for boys who want a swim look that feels fun, confident, and different from a basic swim cap."
          themes={[
            'Black cap with black loc-style play hair',
            'Blue cap with wave-inspired design',
            'Red and black adventure cap',
            'Squid-themed cap for a fun sea-creature look',
          ]}
          ctaLabel="Explore Boy Caps"
          ctaHref="#boys"
        />
        <AudienceCard
          tone="sun"
          emoji="☀️"
          title="Unisex Caps"
          subtitle="Made for Every Kid Who Loves the Water"
          copy="Fun, creativity, and self-expression for any kid at the pool. Ocean themes, bold colors, and playful hair styles mean there is a SquidnSplash style for every splasher."
          themes={[
            'Ocean-themed designs',
            'Bold summer colors',
            'Playful hair in every shade',
            'Stand-out styles for every kid',
          ]}
          ctaLabel="See All Styles"
          ctaHref="#shop"
        />
      </div>
    </section>
  )
}

function AudienceCard({
  tone,
  emoji,
  title,
  subtitle,
  copy,
  themes,
  ctaLabel,
  ctaHref,
}: {
  tone: 'pink' | 'ocean' | 'sun'
  emoji: string
  title: string
  subtitle: string
  copy: string
  themes: Array<string>
  ctaLabel: string
  ctaHref: string
}) {
  const toneStyles = {
    pink: {
      bg: 'bg-gradient-to-br from-pink-500 to-fuchsia-600',
      chipBg: 'bg-pink-50 text-pink-700',
      btn: 'bg-pink-600 hover:bg-pink-700',
    },
    ocean: {
      bg: 'bg-gradient-to-br from-sky-600 to-slate-800',
      chipBg: 'bg-sky-50 text-sky-700',
      btn: 'bg-sky-700 hover:bg-sky-800',
    },
    sun: {
      bg: 'bg-gradient-to-br from-amber-400 to-orange-500',
      chipBg: 'bg-amber-50 text-amber-800',
      btn: 'bg-amber-500 hover:bg-amber-600',
    },
  }[tone]

  return (
    <div className="flex flex-col overflow-hidden rounded-[28px] bg-white shadow-xl ring-1 ring-slate-100">
      <div className={`${toneStyles.bg} p-6 text-white`}>
        <div className="text-3xl">{emoji}</div>
        <h3
          className="mt-2 text-2xl font-black"
          style={{ fontFamily: "'Fredoka', sans-serif" }}
        >
          {title}
        </h3>
        <div className="text-sm font-semibold text-white/90">{subtitle}</div>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-slate-700">{copy}</p>
        <ul className="mt-5 space-y-2 text-sm">
          {themes.map((t) => (
            <li key={t} className="flex items-start gap-2">
              <span
                className={`mt-0.5 inline-flex h-5 w-5 flex-none items-center justify-center rounded-full text-[11px] font-bold ${toneStyles.chipBg}`}
              >
                ✓
              </span>
              <span className="text-slate-700">{t}</span>
            </li>
          ))}
        </ul>
        <a
          href={ctaHref}
          className={`mt-6 inline-flex items-center justify-center gap-2 rounded-full ${toneStyles.btn} px-4 py-2.5 text-sm font-bold text-white shadow-md transition`}
        >
          {ctaLabel} →
        </a>
      </div>
    </div>
  )
}

function ParentTrust() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-16 md:py-24">
      <div className="grid gap-10 md:grid-cols-5 items-center">
        <div className="md:col-span-2">
          <div className="relative mx-auto aspect-[3/4] w-full max-w-sm overflow-hidden rounded-[32px] shadow-xl ring-1 ring-pink-100">
            <img
              src="/hero-summer.png"
              alt="Two kids wearing SquidnSplash caps"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
        <div className="md:col-span-3">
          <span className="inline-block rounded-full bg-sky-100 px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-sky-700">
            Parent Approved
          </span>
          <h2
            className="mt-3 text-3xl md:text-4xl font-black tracking-tight"
            style={{ fontFamily: "'Fredoka', sans-serif" }}
          >
            Designed with parents in mind.
          </h2>
          <p className="mt-4 text-slate-700 text-lg">
            SquidnSplash blends playful style with practical swim headwear.
            Each cap is created to give kids a fun, expressive look while
            making swim time more enjoyable. Whether it is a family vacation,
            swim class, pool party, or backyard splash day, SquidnSplash helps
            children feel confident, creative, and ready for summer fun.
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <TrustTile
              emoji="🛡️"
              title="Thoughtful build"
              body="Polyurethane cap with a waterproof inner layer plus adjustable strap tucked inside."
            />
            <TrustTile
              emoji="🎉"
              title="Kids actually want it"
              body="Attached play hair turns swim time into dress-up, cosplay, and summer fun."
            />
            <TrustTile
              emoji="📏"
              title="Grows with them"
              body="Built-in adjustable strap sizes the cap for children ages 3 and up."
            />
            <TrustTile
              emoji="🧺"
              title="Simple care"
              body="Gentle hand wash with mild soap, air dry. That is it."
            />
          </div>
        </div>
      </div>
    </section>
  )
}

function TrustTile({
  emoji,
  title,
  body,
}: {
  emoji: string
  title: string
  body: string
}) {
  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-4 shadow-sm">
      <div className="text-2xl">{emoji}</div>
      <div className="mt-1 font-extrabold text-slate-900">{title}</div>
      <div className="text-sm text-slate-600">{body}</div>
    </div>
  )
}

function HowItWorks() {
  const steps = [
    {
      n: '1',
      title: 'Tuck real hair inside',
      body: 'Slip the cap on and tuck all real hair inside so the waterproof inner layer can do its job.',
    },
    {
      n: '2',
      title: 'Hide the adjustable strap',
      body: 'Tuck the built-in strap string inside the cap for a secure, comfy fit for ages 3 and up.',
    },
    {
      n: '3',
      title: 'Style the play hair',
      body: 'Cut it, curl it, braid it — whatever the adventure calls for. Heat-resistant synthetic on girls caps, real human hair on boys caps.',
    },
    {
      n: '4',
      title: 'Make a splash',
      body: 'Hair stays dry for splash play and above-water fun. Underwater play is acceptable for cosplay!',
    },
  ]
  return (
    <section className="bg-gradient-to-br from-sky-50 via-white to-pink-50 py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <div className="text-center">
          <span className="inline-block rounded-full bg-pink-100 px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-pink-700">
            How it works
          </span>
          <h2
            className="mt-3 text-3xl md:text-4xl font-black tracking-tight"
            style={{ fontFamily: "'Fredoka', sans-serif" }}
          >
            From tuck-in to splash-down in 4 easy steps
          </h2>
        </div>
        <ol className="mt-10 grid gap-5 md:grid-cols-4">
          {steps.map((s) => (
            <li
              key={s.n}
              className="relative rounded-2xl bg-white p-5 shadow-md ring-1 ring-slate-100"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-pink-500 to-sky-500 text-white font-black">
                {s.n}
              </div>
              <div className="mt-3 font-extrabold text-slate-900">{s.title}</div>
              <div className="mt-1 text-sm text-slate-600">{s.body}</div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function CareBand() {
  return (
    <section id="care" className="mx-auto max-w-6xl px-5 py-16 md:py-24">
      <div className="grid gap-10 md:grid-cols-2 items-center">
        <div>
          <span className="inline-block rounded-full bg-amber-100 px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-amber-800">
            Fit & Care
          </span>
          <h2
            className="mt-3 text-3xl md:text-4xl font-black tracking-tight"
            style={{ fontFamily: "'Fredoka', sans-serif" }}
          >
            Easy on. Easy care. Easy summer.
          </h2>
          <ul className="mt-5 space-y-3 text-slate-700">
            <CareItem
              label="Material"
              value="Polyurethane swim cap with an added layer of waterproof material to help keep water out."
            />
            <CareItem
              label="Girls hair"
              value="30 inches of heat-resistant synthetic fiber — cut it, curl it, whatever you want."
            />
            <CareItem
              label="Boys hair"
              value="10 inches of 100% human hair. Premium feel, a little more — reasonably priced."
            />
            <CareItem
              label="Fit"
              value="Built-in adjustable strap makes it sizable for children 3 and up."
            />
            <CareItem
              label="Washing"
              value="Gentle hand wash with mild soap only. Air dry — no heat drying."
            />
          </ul>
        </div>
        <div className="relative rounded-[28px] bg-gradient-to-br from-pink-100 via-white to-sky-100 p-6 shadow-xl ring-1 ring-pink-100">
          <div className="grid grid-cols-2 gap-4">
            <img
              src="/products/girls-pink-pink.png"
              alt=""
              className="aspect-square w-full rounded-2xl object-cover"
            />
            <img
              src="/products/girls-pink-rainbow.png"
              alt=""
              className="aspect-square w-full rounded-2xl object-cover mt-6"
            />
            <img
              src="/products/boys-black-brown.png"
              alt=""
              className="aspect-square w-full rounded-2xl object-cover"
            />
            <img
              src="/products/boys-black-red.png"
              alt=""
              className="aspect-square w-full rounded-2xl object-cover mt-6"
            />
          </div>
          <div className="absolute -top-4 -left-4 rounded-2xl bg-white px-3 py-2 shadow-md text-xs font-bold uppercase tracking-widest text-pink-600">
            Every shade
          </div>
          <div className="absolute -bottom-4 -right-4 rounded-2xl bg-gradient-to-r from-pink-500 to-sky-500 px-3 py-2 shadow-md text-xs font-bold uppercase tracking-widest text-white">
            Every wave
          </div>
        </div>
      </div>
    </section>
  )
}

function CareItem({ label, value }: { label: string; value: string }) {
  return (
    <li className="flex gap-3">
      <div className="flex-none rounded-full bg-pink-100 px-3 py-1 text-xs font-bold uppercase tracking-widest text-pink-700 self-start">
        {label}
      </div>
      <div className="text-slate-700">{value}</div>
    </li>
  )
}

function Faq() {
  const faqs = [
    {
      q: 'What ages are SquidnSplash caps designed for?',
      a: 'SquidnSplash caps are made for children ages 3 and up. The built-in adjustable strap tucks inside the cap so it can be sized to fit comfortably as kids grow.',
    },
    {
      q: 'Will my child’s real hair stay dry?',
      a: 'The cap features a polyurethane shell with a waterproof inner layer. When real hair is fully tucked inside the cap and the strap is adjusted, it delivers a full splash effect that keeps hair dry during splash play and above-water fun. Underwater play is acceptable for cosplay, but we recommend the cap for splash and surface play.',
    },
    {
      q: 'Is the play hair safe for my child?',
      a: 'Yes. Girl caps use 30 inches of heat-resistant synthetic fiber that is safe to cut, curl, and style. Boy caps use 10 inches of 100% human hair. Both are securely attached to the cap so they stay in place during play.',
    },
    {
      q: 'How do I clean the cap and play hair?',
      a: 'Gentle hand wash with mild soap only, then air dry. Avoid heat drying, harsh detergents, and washing machines so the cap and play hair stay in great shape season after season.',
    },
    {
      q: 'Can the play hair be styled?',
      a: 'Absolutely — that’s a huge part of the fun. Cut it, braid it, add curls, accessorize with bows or clips. The synthetic fiber on girl caps is heat-resistant for light styling, and the human hair on boy caps can be styled like real hair.',
    },
    {
      q: 'Why are the boy caps priced higher than the girl caps?',
      a: 'Boy caps include 100% real human hair, which is a premium material and costs more than synthetic. We kept the price as approachable as possible while still giving kids and parents a real-hair experience.',
    },
    {
      q: 'Is adult supervision needed?',
      a: 'Yes. SquidnSplash caps are designed for splash play and general swim fun, and as with all water activities, an adult should always be present and supervising children around water.',
    },
    {
      q: 'Will the cap stretch out or lose its shape?',
      a: 'The polyurethane shell and adjustable strap are built to hold their shape with normal use and gentle care. Hand washing with mild soap and air drying helps the cap last longer.',
    },
    {
      q: 'How is my order shipped?',
      a: 'Once your order is placed through secure Stripe checkout, you’ll receive a confirmation email and tracking details as soon as your cap ships out.',
    },
  ]

  return (
    <section
      id="faq"
      className="bg-gradient-to-br from-pink-50 via-white to-sky-50 py-16 md:py-24"
    >
      <div className="mx-auto max-w-4xl px-5">
        <div className="text-center">
          <span className="inline-block rounded-full bg-sky-100 px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-sky-700">
            Parents Ask
          </span>
          <h2
            className="mt-3 text-3xl md:text-5xl font-black tracking-tight"
            style={{ fontFamily: "'Fredoka', sans-serif" }}
          >
            Questions parents ask before they splash
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-slate-600">
            Everything you need to know about SquidnSplash caps — from fit
            and fabric to care, safety, and styling.
          </p>
        </div>

        <div className="mt-10 space-y-3">
          {faqs.map((item) => (
            <details
              key={item.q}
              className="group rounded-2xl border border-pink-100 bg-white p-5 shadow-sm open:shadow-md transition"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left font-extrabold text-slate-900">
                <span>{item.q}</span>
                <span
                  aria-hidden
                  className="flex h-7 w-7 flex-none items-center justify-center rounded-full bg-gradient-to-br from-pink-500 to-sky-500 text-white text-sm font-black transition-transform group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="mt-3 text-slate-700 leading-relaxed">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

function CtaBand() {
  return (
    <section className="relative mx-auto my-12 max-w-6xl overflow-hidden rounded-[36px] bg-gradient-to-br from-pink-500 via-fuchsia-500 to-sky-500 p-10 md:p-14 text-white shadow-2xl">
      <div className="absolute -top-10 -right-10 h-48 w-48 rounded-full bg-white/10 blur-3xl" />
      <div className="absolute -bottom-10 -left-10 h-48 w-48 rounded-full bg-white/10 blur-3xl" />
      <div className="relative">
        <span className="inline-block rounded-full bg-white/20 px-3 py-1 text-xs font-bold uppercase tracking-[0.18em]">
          Ready?
        </span>
        <h2
          className="mt-3 text-4xl md:text-5xl font-black tracking-tight"
          style={{ fontFamily: "'Fredoka', sans-serif" }}
        >
          Make every splash a statement.
        </h2>
        <p className="mt-4 max-w-xl text-white/90 text-lg">
          A must-have summer accessory for families who want swim time to feel
          memorable, stylish, and full of personality.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <a
            href="#shop"
            className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-bold text-pink-600 shadow-lg hover:bg-pink-50 transition"
          >
            🛍️ Shop Summer Caps
          </a>
          <a
            href="#girls"
            className="inline-flex items-center gap-2 rounded-full border-2 border-white/70 px-5 py-3 font-bold text-white hover:bg-white/10 transition"
          >
            Explore Girl Caps
          </a>
          <a
            href="#boys"
            className="inline-flex items-center gap-2 rounded-full border-2 border-white/70 px-5 py-3 font-bold text-white hover:bg-white/10 transition"
          >
            Explore Boy Caps
          </a>
        </div>
      </div>
    </section>
  )
}
