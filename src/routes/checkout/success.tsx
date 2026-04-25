import { Link, createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/checkout/success')({
  component: CheckoutSuccess,
})

function CheckoutSuccess() {
  return (
    <div className="mx-auto max-w-2xl px-5 py-20">
      <div className="relative overflow-hidden rounded-[32px] bg-gradient-to-br from-pink-500 via-fuchsia-500 to-sky-500 p-10 text-center text-white shadow-2xl">
        <div className="absolute -top-10 -right-10 h-48 w-48 rounded-full bg-white/10 blur-3xl" />
        <div className="relative">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-white text-4xl text-pink-600 shadow-lg">
            🎉
          </div>
          <h1
            className="mt-6 text-3xl md:text-4xl font-black"
            style={{ fontFamily: "'Fredoka', sans-serif" }}
          >
            Splash party incoming!
          </h1>
          <p className="mt-3 text-white/90">
            Thanks for your order. Your SquidnSplash cap is on its way — get
            ready for pool days, dress-up adventures, and big summer energy.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-bold text-pink-600 shadow-md hover:bg-pink-50 transition"
            >
              🏠 Back to home
            </Link>
            <a
              href="/#shop"
              className="inline-flex items-center gap-2 rounded-full border-2 border-white/70 px-6 py-3 font-bold text-white hover:bg-white/10 transition"
            >
              Shop more styles
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
