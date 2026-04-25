import { createServerFn } from '@tanstack/react-start'
import products, { findVariant } from '@/data/products'

export const getStripeEnabled = createServerFn({ method: 'GET' }).handler(
  () => !!process.env.STRIPE_SECRET_KEY,
)

interface CheckoutInput {
  productId: number
  variantId?: string
}

export const createCheckoutSession = createServerFn({
  method: 'POST',
})
  .inputValidator((input: CheckoutInput) => input)
  .handler(async ({ data }) => {
    if (!process.env.STRIPE_SECRET_KEY) {
      throw new Error('Stripe is not configured')
    }
    const { default: Stripe } = await import('stripe')
    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY)

    const product = products.find((p) => p.id === data.productId)
    if (!product) {
      throw new Error('Product not found')
    }
    const variant = findVariant(product, data.variantId)

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: {
            currency: 'usd',
            product_data: {
              name: `${product.name} — ${variant.name}`,
              description: `${variant.colorLabel} · ${variant.hairLabel} · ${variant.hairLength}`,
              images: [
                `${process.env.SITE_URL ?? 'http://localhost:3000'}${variant.image}`,
              ],
            },
            unit_amount: product.price * 100,
          },
          quantity: 1,
        },
      ],
      mode: 'payment',
      success_url: `${process.env.SITE_URL ?? 'http://localhost:3000'}/checkout/success`,
      cancel_url: `${process.env.SITE_URL ?? 'http://localhost:3000'}/checkout/cancel`,
    })

    return session.url
  })
