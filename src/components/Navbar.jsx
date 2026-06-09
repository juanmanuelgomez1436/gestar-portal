import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'

const links = [
  { label: 'Inicio',             href: '#inicio' },
  { label: 'Ecosistema',         href: '#ecosistema' },
  { label: 'Componentes',        href: '#componentes' },
  { label: 'Rutas formativas',   href: '#rutas' },
  { label: 'Valor institucional',href: '#institucional' },
  { label: 'Accesos',            href: '#accesos' },
  { label: 'Contacto',           href: '#contacto' },
]

export default function Navbar() {
  const [open, setOpen]       = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-primary-950/95 backdrop-blur-md shadow-lg' : 'bg-primary-950/80 backdrop-blur-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a href="#inicio" className="flex items-center gap-2 group">
            <img src="/LOGOTIPO.png" alt="GESTAR" className="h-9 w-auto" />
            <span className="text-white font-bold text-xl tracking-wide group-hover:text-accent-400 transition-colors">
              GESTAR
            </span>
          </a>

          {/* Desktop links */}
          <div className="hidden lg:flex items-center gap-1">
            {links.map(l => (
              <a
                key={l.href}
                href={l.href}
                className="text-gray-300 hover:text-white hover:bg-white/10 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200"
              >
                {l.label}
              </a>
            ))}
          </div>

          {/* CTA */}
          <a
            href="https://campus-virtual-ens9-smoky.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden lg:inline-flex items-center gap-2 bg-accent-500 hover:bg-accent-600 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-all duration-200 shadow-md hover:shadow-accent-500/30"
          >
            Ingresar al Campus
          </a>

          {/* Mobile toggle */}
          <button
            onClick={() => setOpen(!open)}
            className="lg:hidden text-gray-300 hover:text-white p-2 rounded-lg hover:bg-white/10 transition-colors"
            aria-label="Menú"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden bg-primary-950/98 border-t border-white/10 px-4 pt-3 pb-5 space-y-1">
          {links.map(l => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block text-gray-300 hover:text-white hover:bg-white/10 px-3 py-2 rounded-lg text-sm font-medium transition-all"
            >
              {l.label}
            </a>
          ))}
          <a
            href="https://campus-virtual-ens9-smoky.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="block mt-3 text-center bg-accent-500 hover:bg-accent-600 text-white text-sm font-semibold px-4 py-2.5 rounded-lg transition-all"
          >
            Ingresar al Campus
          </a>
        </div>
      )}
    </nav>
  )
}
