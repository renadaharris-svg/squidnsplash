import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/style')({
  component: StyleIdeas,
  head: () => ({
    meta: [
      { title: 'Style Ideas — SquidnSplash' },
      {
        name: 'description',
        content:
          'Creative ways to wear your SquidnSplash cap — mermaid stickers, glitter shimmer, clips and bows, costume pairings, and more.',
      },
    ],
  }),
})

type Idea = {
  id: string
  image: string
  alt: string
  kicker: string
  title: string
  description: string
  tips: string[]
  accent: string
  feature?: boolean
}

const ideas: Idea[] = [
  {
    id: 'mermaid-stickers',
    image: '/style/mermaid-jewels-pink.jpeg',
    alt: 'A girl in a pink SquidnSplash cap with a jeweled forehead piece and stick-on mermaid accents.',
    kicker: 'Stick-on magic',
    title: 'Mermaid stickers and forehead jewels',
    description:
      'The polyurethane cap is a perfect canvas for peel-and-stick fun. Kid-safe face jewels along the hairline and small mermaid-scale or starfish stickers across the crown instantly turn the cap into a full costume piece.',
    tips: [
      'Use cosmetic-grade face jewels with body-safe adhesive',
      'Stick-on designs pop off cleanly — no residue on the cap',
      'Pair with a shell necklace for the full Ariel moment',
    ],
    accent: 'from-pink-500 to-fuchsia-500',
    feature: true,
  },
  {
    id: 'glitter-shimmer',
    image: '/style/mermaid-jewels-closeup.jpeg',
    alt: 'Close-up of a child with shimmering cheeks, jeweled forehead piece, and long pink play hair.',
    kicker: 'Add the sparkle',
    title: 'Glitter shimmer finish',
    description:
      'A little dab of kid-safe cosmetic glitter gel on the cheeks, temples, and along the cap edge catches every photo. Think mermaid freckles — shimmery, not sticky.',
    tips: [
      'Reach for water-based cosmetic glitter — easy to rinse after the pool',
      'Blend a touch along the hairline where cap meets skin',
      'Finish with a clear lip gloss for full dewy-mermaid energy',
    ],
    accent: 'from-fuchsia-400 to-pink-500',
  },
  {
    id: 'clips-and-bows',
    image: '/style/pool-float-smile.jpeg',
    alt: 'Child resting on a pool float wearing a pink cap with pink hair styled half up.',
    kicker: 'Accessorize the play hair',
    title: 'Clips, bows and tiny butterflies',
    description:
      'The 30" play hair takes clips like real hair does. Try a row of mini butterfly clips, a silk bow at the ponytail, or two half-up sections pulled back with scrunchies.',
    tips: [
      'Half-up pigtails keep the cap line hidden on photo day',
      'Butterfly clips peek through the pink for a Y2K look',
      'A velvet bow at the nape keeps everything pool-ready',
    ],
    accent: 'from-sky-500 to-pink-500',
  },
  {
    id: 'sunnies',
    image: '/style/poolside-sunglasses.jpeg',
    alt: 'Child leaning on the pool edge wearing white round sunglasses and a pink mermaid cap.',
    kicker: 'Pool accessories',
    title: 'Sunglasses, headbands and visors',
    description:
      'Layer on the pool-side accessories. Round sunglasses soften the look, skinny headbands sit neatly on top of the cap, and a terry visor pulls everything into a retro summer vibe.',
    tips: [
      'Skinny elastic headbands sit flat over the cap without pulling',
      'Round or heart-shaped kid sunglasses add instant personality',
      'A terry wristband doubles as a bracelet for the photos',
    ],
    accent: 'from-pink-400 to-amber-400',
  },
  {
    id: 'costume-pairing',
    image: '/style/mermaid-bubbles.jpeg',
    alt: 'Girl in a pink mermaid cap and blue scale skirt, surrounded by soap bubbles.',
    kicker: 'Dress the part',
    title: 'Costume pairings',
    description:
      'Lean into the fantasy. A sequin mermaid skirt, a shell top, and a shimmer swim suit turn the cap into the centerpiece of a full dress-up. Bubbles and a blue backdrop complete the under-the-sea shot.',
    tips: [
      'Sequin fabrics catch sunlight beautifully in pool photos',
      'A bubble machine is the easiest "underwater" effect at home',
      'Try a shell tiara instead of a crown for birthday shoots',
    ],
    accent: 'from-sky-500 to-teal-400',
  },
  {
    id: 'pool-props',
    image: '/style/pool-float-swim.jpeg',
    alt: 'Child swimming through a pool with long pink play hair trailing behind them.',
    kicker: 'Make a splash',
    title: 'Pool floats and props',
    description:
      'The cap is made for above-water splash play — lean into it. Pair with a unicorn float, a shell-shaped pool noodle, or an oversized shell raft for a scroll-stopping moment.',
    tips: [
      'Checkered or pastel floats photograph best against pink hair',
      'A metallic pool noodle doubles as a "mermaid scepter"',
      'Rinse the cap with fresh water after chlorine — no heat drying',
    ],
    accent: 'from-sky-400 to-cyan-400',
  },
]

const [featured, ...rest] = ideas

function StyleIdeas() {
  return (
    <main className="overflow-x-hidden">
      <HeroBand />
      <FeaturedIdea idea={featured} />
      <IdeaGrid ideas={rest} />
      <StarterKit />
      <ClosingBand />
    </main>
  )
}

function HeroBand() {
  return (
    <section className="relative pt-14 pb-12 md:pt-20 md:pb-16">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-sky-100 via-pink-50 to-white" />
      <div className="absolute inset-0 -z-10 pattern-wave opacity-60" />
      <div className="bubble h-20 w-20 left-[7%] top-[20%] opacity-60" />
      <div className="bubble h-10 w-10 left-[22%] top-[62%] opacity-70" />
      <div className="bubble h-14 w-14 right-[10%] top-[28%] opacity-60" />
      <div className="bubble h-6 w-6 right-[22%] top-[68%] opacity-70" />

      <div className="mx-auto max-w-4xl px-6 text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-pink-200 bg-white/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-pink-600 shadow-sm">
          <span aria-hidden>✨</span> Style Ideas
        </span>
        <h1
          className="mt-5 text-4xl md:text-6xl font-black leading-[1.05] tracking-tight text-slate-900"
          style={{ fontFamily: "'Fredoka', sans-serif" }}
        >
          Creative ways to{' '}
          <span className="bg-gradient-to-r from-pink-500 via-fuchsia-500 to-sky-500 bg-clip-text text-transparent">
            wear your splash
          </span>
          .
        </h1>
        <p className="mt-5 mx-auto max-w-2xl text-lg text-slate-700">
          Stick-on mermaid scales, a dab of glitter gel, a row of butterfly
          clips — the cap is a canvas. Here are the easiest ways to turn one
          SquidnSplash cap into a hundred different looks.
        </p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <a
            href="/#shop"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-pink-500 via-fuchsia-500 to-sky-500 px-6 py-3 font-bold text-white shadow-[0_14px_36px_-10px_rgba(236,72,153,0.7)] hover:brightness-110 transition"
          >
            🛍️ Shop The Caps
          </a>
          <a
            href="#starter-kit"
            className="inline-flex items-center gap-2 rounded-full border-2 border-pink-300 bg-white px-5 py-3 font-bold text-pink-600 hover:bg-pink-50 transition"
          >
            Starter Kit
          </a>
        </div>
      </div>
    </section>
  )
}

function FeaturedIdea({ idea }: { idea: Idea }) {
  return (
    <section className="mx-auto max-w-7xl px-6 pb-14">
      <div className="grid gap-8 overflow-hidden rounded-[2rem] border border-pink-100 bg-white shadow-xl md:grid-cols-2">
        <div className="relative">
          <img
            src={idea.image}
            alt={idea.alt}
            className="h-full w-full object-cover md:aspect-auto aspect-[4/5]"
          />
          <div
            className={`absolute left-5 top-5 inline-flex items-center gap-2 rounded-full bg-gradient-to-r ${idea.accent} px-3 py-1 text-xs font-bold uppercase tracking-wider text-white shadow-md`}
          >
            ⭐ Featured idea
          </div>
        </div>
        <div className="flex flex-col justify-center p-8 md:p-12">
          <div className="text-xs font-bold uppercase tracking-[0.22em] text-pink-500">
            {idea.kicker}
          </div>
          <h2
            className="mt-2 text-3xl md:text-4xl font-black leading-tight text-slate-900"
            style={{ fontFamily: "'Fredoka', sans-serif" }}
          >
            {idea.title}
          </h2>
          <p className="mt-5 text-lg text-slate-700 leading-relaxed">
            {idea.description}
          </p>
          <ul className="mt-6 space-y-2 text-sm text-slate-700">
            {idea.tips.map((tip) => (
              <li key={tip} className="flex gap-2">
                <span className="mt-0.5 inline-flex h-5 w-5 flex-none items-center justify-center rounded-full bg-pink-100 text-[11px] font-bold text-pink-700">
                  ✦
                </span>
                {tip}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

function IdeaGrid({ ideas }: { ideas: Idea[] }) {
  return (
    <section className="mx-auto max-w-7xl px-6 pb-16">
      <div className="flex items-end justify-between flex-wrap gap-4 mb-8">
        <div>
          <div className="text-xs font-bold uppercase tracking-[0.22em] text-sky-600">
            Style gallery
          </div>
          <h2
            className="mt-1 text-3xl md:text-4xl font-black text-slate-900"
            style={{ fontFamily: "'Fredoka', sans-serif" }}
          >
            One cap, a hundred looks.
          </h2>
        </div>
        <p className="max-w-md text-slate-600">
          Mix stickers, clips, accessories and props. Every idea below uses
          things you can grab from the craft aisle or the pool bag.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {ideas.map((idea) => (
          <IdeaCard key={idea.id} idea={idea} />
        ))}
      </div>
    </section>
  )
}

function IdeaCard({ idea }: { idea: Idea }) {
  return (
    <figure className="flex flex-col overflow-hidden rounded-3xl border border-pink-100 bg-white shadow-md hover:shadow-xl transition-shadow">
      <div className="relative">
        <img
          src={idea.image}
          alt={idea.alt}
          loading="lazy"
          className="aspect-[4/5] w-full object-cover"
        />
        <span
          className={`absolute left-4 top-4 inline-flex items-center gap-1 rounded-full bg-gradient-to-r ${idea.accent} px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white shadow-md`}
        >
          {idea.kicker}
        </span>
      </div>
      <figcaption className="flex flex-1 flex-col p-5">
        <div
          className="text-xl font-black leading-tight text-slate-900"
          style={{ fontFamily: "'Fredoka', sans-serif" }}
        >
          {idea.title}
        </div>
        <p className="mt-2 text-sm text-slate-700 leading-relaxed">
          {idea.description}
        </p>
        <ul className="mt-4 space-y-1.5 text-xs text-slate-600">
          {idea.tips.map((tip) => (
            <li key={tip} className="flex gap-2">
              <span className="mt-1 h-1.5 w-1.5 flex-none rounded-full bg-pink-400" />
              {tip}
            </li>
          ))}
        </ul>
      </figcaption>
    </figure>
  )
}

function StarterKit() {
  const items = [
    { icon: '🐚', label: 'Cosmetic face jewels' },
    { icon: '✨', label: 'Kid-safe glitter gel' },
    { icon: '🎀', label: 'Butterfly clips & bows' },
    { icon: '🕶️', label: 'Round kid sunglasses' },
    { icon: '🧜‍♀️', label: 'Mermaid-scale stickers' },
    { icon: '🫧', label: 'Bubble machine' },
  ]
  return (
    <section id="starter-kit" className="mx-auto max-w-7xl px-6 pb-16">
      <div className="rounded-[2rem] border border-pink-100 bg-white p-8 md:p-12 shadow-md">
        <div className="max-w-2xl">
          <div className="text-xs font-bold uppercase tracking-[0.22em] text-pink-500">
            Styling starter kit
          </div>
          <h2
            className="mt-2 text-3xl md:text-4xl font-black text-slate-900"
            style={{ fontFamily: "'Fredoka', sans-serif" }}
          >
            What to have on hand.
          </h2>
          <p className="mt-3 text-slate-700">
            A tiny craft-drawer refresh unlocks every look on this page. Nothing
            fancy — just the basics that make the cap feel like a costume piece.
          </p>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 md:grid-cols-3">
          {items.map((item) => (
            <div
              key={item.label}
              className="flex items-center gap-4 rounded-2xl border border-pink-100 bg-gradient-to-br from-white to-pink-50 p-4"
            >
              <div className="text-3xl" aria-hidden>
                {item.icon}
              </div>
              <div className="font-semibold text-slate-800">{item.label}</div>
            </div>
          ))}
        </div>
        <p className="mt-6 text-xs text-slate-500">
          Reminder: SquidnSplash caps are made for above-water splash play.
          Adult supervision is always recommended around water.
        </p>
      </div>
    </section>
  )
}

function ClosingBand() {
  return (
    <section className="mx-auto max-w-5xl px-6 pb-20">
      <div className="rounded-[2rem] bg-gradient-to-br from-pink-500 via-fuchsia-500 to-sky-500 p-8 md:p-12 text-center text-white shadow-xl">
        <div className="text-3xl">🌊</div>
        <h2
          className="mt-3 text-3xl md:text-4xl font-black"
          style={{ fontFamily: "'Fredoka', sans-serif" }}
        >
          Ready to style your splash?
        </h2>
        <p className="mt-3 mx-auto max-w-xl text-white/90">
          Grab a cap, raid the craft drawer, and make it yours. Every kid styles
          it differently — that is exactly the point.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <a
            href="/#shop"
            className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-bold text-pink-600 shadow-lg hover:bg-pink-50 transition"
          >
            🛍️ Shop The Caps
          </a>
          <a
            href="/#care"
            className="inline-flex items-center gap-2 rounded-full border-2 border-white/80 bg-white/10 px-5 py-3 font-bold text-white hover:bg-white/20 transition"
          >
            Care & Fit
          </a>
        </div>
      </div>
    </section>
  )
}
