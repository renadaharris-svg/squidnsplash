export interface ProductVariant {
  id: string
  name: string
  colorLabel: string
  hairLabel: string
  hairLength: string
  swatch: string
  accent: string
  image: string
  gallery?: Array<string>
}

export interface Product {
  id: number
  slug: string
  name: string
  audience: 'girls' | 'boys'
  tagline: string
  shortDescription: string
  description: string
  highlights: Array<string>
  material: string
  hairType: string
  ageRange: string
  care: Array<string>
  price: number
  variants: Array<ProductVariant>
}

const products: Array<Product> = [
  {
    id: 1,
    slug: 'girls-splash-cap',
    name: 'Girls SquidnSplash Cap',
    audience: 'girls',
    tagline: 'Pink cap. Big personality. Endless splashes.',
    shortDescription:
      'A playful pink swim cap with attached 30" heat-resistant play hair you can cut, curl, and style. Built-in adjustable strap sizes up or down for kids 3 and up.',
    description:
      'Turn pool days into dress-up adventures with our Girls SquidnSplash Cap. Made from soft polyurethane with an added waterproof inner layer, it is designed to help keep hair dry during splash play and above-water pool time. The attached play hair is heat-resistant synthetic fiber — cut it, curl it, braid it, style it however your kiddo can dream it up. Simply tuck real hair inside the cap, hide the adjustable strap, and let imagination take it from there.',
    highlights: [
      'Polyurethane cap with extra waterproof inner layer',
      '30" heat-resistant synthetic play hair (28" on rainbow variant)',
      'Built-in adjustable strap — sizes for ages 3 and up',
      'Heat-safe: style it, cut it, curl it, braid it',
      'Perfect for splash play, pool parties, vacations, cosplay',
    ],
    material: 'Polyurethane cap with waterproof inner layer',
    hairType: 'Heat-resistant synthetic fiber',
    ageRange: 'Ages 3 and up',
    care: [
      'Gentle hand wash with mild soap only',
      'Air dry — no heat drying',
      'Tuck real hair and adjustable strap inside before swim',
    ],
    price: 39,
    variants: [
      {
        id: 'pink-pink',
        name: 'Bubblegum Dream',
        colorLabel: 'Pink cap',
        hairLabel: 'Pink play hair',
        hairLength: '30"',
        swatch: '#ff9ec7',
        accent: '#ff5fa2',
        image: '/products/girls-pink-pink.png',
        gallery: [
          '/products/girls-pink-pink.png',
          '/products/girls-pink-pink-side.png',
          '/products/girls-pink-pink-back.png',
          '/products/girls-pink-pink-splash.png',
        ],
      },
      {
        id: 'pink-rainbow',
        name: 'Rainbow Splash',
        colorLabel: 'Pink cap',
        hairLabel: 'Rainbow play hair',
        hairLength: '28"',
        swatch:
          'linear-gradient(135deg, #ff6ea6 0%, #ffb96b 25%, #fff06a 50%, #7ee6a8 75%, #7dc4ff 100%)',
        accent: '#ff5fa2',
        image: '/products/girls-pink-rainbow.png',
        gallery: ['/products/girls-pink-rainbow.png'],
      },
    ],
  },
  {
    id: 2,
    slug: 'boys-splash-cap',
    name: 'Boys SquidnSplash Cap',
    audience: 'boys',
    tagline: 'Bold locs. Cool vibes. Ready for adventure.',
    shortDescription:
      '100% human hair locs attached to a sleek black cap with an extra waterproof inner layer. Premium feel, adjustable strap, made for splash play and big energy.',
    description:
      'Meet the Boys SquidnSplash Cap — a sleek black polyurethane cap with an extra waterproof inner layer and attached 10" loc-style hair made from 100% real human hair. Built for boys who want a swim look that stands out. Tuck real hair and the adjustable strap inside the cap, style the locs, and dive into the day. Because it is human hair, this style wears and moves like the real thing.',
    highlights: [
      'Polyurethane cap with extra black waterproof inner layer',
      '10" attached locs — 100% real human hair',
      'Built-in adjustable strap — sizes for ages 3 and up',
      'Premium look and feel — reasonably priced, just a bit more',
      'Great for pool days, beach trips, and bold summer style',
    ],
    material: 'Polyurethane cap with waterproof inner layer',
    hairType: '100% human hair locs',
    ageRange: 'Ages 3 and up',
    care: [
      'Gentle hand wash with mild soap only',
      'Air dry — no heat drying',
      'Tuck real hair and adjustable strap inside before swim',
    ],
    price: 69,
    variants: [
      {
        id: 'black-brown',
        name: 'Sandbar Locs',
        colorLabel: 'Black cap',
        hairLabel: 'Black & brown locs',
        hairLength: '10"',
        swatch: 'linear-gradient(135deg, #1a1a1a 0%, #1a1a1a 50%, #8a5a2b 50%, #8a5a2b 100%)',
        accent: '#8a5a2b',
        image: '/products/boys-black-brown.png',
        gallery: ['/products/boys-black-brown.png'],
      },
      {
        id: 'black-red',
        name: 'Lava Locs',
        colorLabel: 'Black cap',
        hairLabel: 'Black & red locs',
        hairLength: '10"',
        swatch: 'linear-gradient(135deg, #1a1a1a 0%, #1a1a1a 50%, #b01e28 50%, #b01e28 100%)',
        accent: '#b01e28',
        image: '/products/boys-black-red.png',
        gallery: ['/products/boys-black-red.png'],
      },
    ],
  },
]

export default products

export function findProduct(idOrSlug: string | number) {
  const asNum = typeof idOrSlug === 'string' ? Number(idOrSlug) : idOrSlug
  return products.find(
    (p) => p.id === asNum || p.slug === String(idOrSlug),
  )
}

export function findVariant(product: Product, variantId?: string) {
  if (!variantId) return product.variants[0]
  return product.variants.find((v) => v.id === variantId) ?? product.variants[0]
}
