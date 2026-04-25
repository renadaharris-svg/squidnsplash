import { Link, createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/checkout/cancel')({
  component: CheckoutCancel,
})

function CheckoutCancel() {
  return (
    <div className="mx-auto max-w-2xl px-5 py-20">
      <div className="rounded-[32px] bg-white p-10 text-center shadow-xl ring-1 ring-pink-100">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-pink-100 text-4xl">
          🌊
        </div>
        <h1
          className="mt-6 text-3xl md:text-4xl font-black text-slate-900"
          style={{ fontFamily: "'Fredoka', sans-serif" }}
        >
          Took a breather!
        </h1>
        <p className="mt-3 text-slate-600">
          Your checkout was cancelled and no charges were made. Your splash
          adventure is still waiting whenever you are ready.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-pink-500 via-fuchsia-500 to-sky-500 px-6 py-3 font-bold text-white shadow-md hover:brightness-110 transition"
          >
            🏠 Back to home
          </Link>
          <a
            href="/#shop"
            className="inline-flex items-center gap-2 rounded-full border-2 border-pink-300 px-6 py-3 font-bold text-pink-600 hover:bg-pink-50 transition"
          >
            Try a different style
          </a>
        </div>
      </div>
    </div>
  )
}
