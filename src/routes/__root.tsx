import { HeadContent, Scripts, createRootRoute } from '@tanstack/react-router'
import { Header } from '@/components/Header'

import '../styles.css'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      {
        title: 'SquidnSplash — Swim Caps + Play Hair for Kids',
      },
      {
        name: 'description',
        content:
          'SquidnSplash swim caps make pool days more fun with attached play hair, bold colors, and imaginative styles for kids ages 3 and up.',
      },
      { name: 'theme-color', content: '#ec4899' },
    ],
    links: [
      { rel: 'icon', href: '/logo.png' },
      { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
      { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossOrigin: '' },
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600;700&family=Nunito:wght@400;600;700;800&display=swap',
      },
    ],
  }),
  shellComponent: RootDocument,
})

function SiteFooter() {
  return (
    <footer className="mt-24 bg-gradient-to-br from-pink-500 via-fuchsia-500 to-sky-500 text-white">
      <div className="mx-auto max-w-7xl px-6 py-12 grid gap-8 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-3">
            <img
              src="/logo.png"
              alt="SquidnSplash"
              className="h-10 w-10 rounded-full bg-white/90 p-1"
            />
            <div className="font-black text-xl">SquidnSplash</div>
          </div>
          <p className="mt-3 text-white/90 text-sm max-w-xs">
            Swim caps with attached play hair. Designed for splashes, pool parties,
            vacations, and everyday summer magic.
          </p>
        </div>
        <div className="text-sm">
          <div className="font-bold uppercase tracking-wider mb-2 text-white/80">
            Safety note
          </div>
          <p className="text-white/90">
            SquidnSplash caps are intended for splash play and general swim fun.
            Adult supervision is always recommended around water.
          </p>
        </div>
        <div className="text-sm">
          <div className="font-bold uppercase tracking-wider mb-2 text-white/80">
            Care
          </div>
          <ul className="space-y-1 text-white/90">
            <li>Air dry only</li>
            <li>Gentle hand wash with mild soap</li>
            <li>Tuck real hair inside before swim</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/20">
        <div className="mx-auto max-w-7xl px-6 py-4 text-xs text-white/80 flex flex-col md:flex-row items-center justify-between gap-2">
          <div>© {new Date().getFullYear()} SquidnSplash. Make every splash a statement.</div>
          <div>Designed with parents in mind 💖</div>
        </div>
      </div>
    </footer>
  )
}

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        <Header />
        {children}
        <SiteFooter />
        <Scripts />
      </body>
    </html>
  )
}
