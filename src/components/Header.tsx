import { Link } from '@tanstack/react-router'

export function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-pink-100/70 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-3">
        <Link to="/" className="flex items-center gap-3 group">
          <img
            src="/logo.png"
            alt="SquidnSplash logo"
            className="h-10 w-10 rounded-full object-contain ring-2 ring-pink-200 group-hover:ring-pink-400 transition"
          />
          <div className="leading-tight">
            <div className="font-black text-lg tracking-tight">
              <span className="bg-gradient-to-r from-pink-500 via-fuchsia-500 to-sky-500 bg-clip-text text-transparent">
                SquidnSplash
              </span>
            </div>
            <div className="text-[11px] uppercase tracking-[0.18em] text-slate-500">
              Swim Cap · Play Hair
            </div>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-6 text-sm font-semibold text-slate-700">
          <a href="/#shop" className="hover:text-pink-600 transition">
            Shop
          </a>
          <a href="/#girls" className="hover:text-pink-600 transition">
            Shop Splash Caps
          </a>
          <a href="/#faq" className="hover:text-pink-600 transition">
            FAQ
          </a>
          <Link to="/style" className="hover:text-pink-600 transition">
            Style Ideas
          </Link>
          <a href="/#care" className="hover:text-pink-600 transition">
            Care & Fit
          </a>
        </nav>

        <a
          href="/#shop"
          className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-pink-500 to-sky-500 px-4 py-2 text-sm font-semibold text-white shadow-md hover:shadow-lg transition"
        >
          <span aria-hidden>🌊</span> Get Pool-Ready
        </a>
      </div>
    </header>
  )
}
