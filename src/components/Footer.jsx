import { BookOpen, Briefcase, Receipt, MapPin } from 'lucide-react'

const links = [
  { label: 'Campus Virtual', url: 'https://campus-virtual-ens9-smoky.vercel.app/',  icon: BookOpen },
  { label: 'Gestión 360',    url: 'https://gestion-360-emprende.vercel.app/',        icon: Briefcase },
  { label: 'Tribut.Ar',      url: 'https://tributar2026nuevo.vercel.app/',            icon: Receipt },
]

const navLinks = [
  { label: 'Inicio',              href: '#inicio' },
  { label: 'Ecosistema',          href: '#ecosistema' },
  { label: 'Componentes',         href: '#componentes' },
  { label: 'Rutas formativas',    href: '#rutas' },
  { label: 'Valor institucional', href: '#institucional' },
  { label: 'Accesos',             href: '#accesos' },
  { label: 'Contacto',            href: '#contacto' },
]

export default function Footer() {
  return (
    <footer className="bg-primary-950 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <img src="/LOGOTIPO.png" alt="GESTAR" className="h-10 w-auto" />
              <span className="text-white font-black text-2xl tracking-wide">GESTAR</span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed mb-4 max-w-xs">
              Campus web de cursos autoasistidos y simuladores administrativos.
              Un ecosistema digital para fortalecer la formación técnica.
            </p>
            <div className="flex items-center gap-2 text-gray-600 text-xs">
              <MapPin size={13} />
              <span>Wanda, Misiones · 2026</span>
            </div>
          </div>

          {/* Nav */}
          <div>
            <h4 className="text-white text-xs font-bold uppercase tracking-widest mb-5">Navegación</h4>
            <ul className="space-y-2.5">
              {navLinks.map(l => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-gray-500 hover:text-white text-sm transition-colors"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Apps */}
          <div>
            <h4 className="text-white text-xs font-bold uppercase tracking-widest mb-5">Aplicaciones</h4>
            <ul className="space-y-3">
              {links.map(({ label, url, icon: Icon }) => (
                <li key={label}>
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 text-gray-500 hover:text-accent-400 text-sm transition-colors group"
                  >
                    <Icon size={14} className="group-hover:text-accent-400 transition-colors" />
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-600 text-xs text-center sm:text-left">
            © 2026 GESTAR · Ecosistema Digital Educativo · Desarrollado por Juan Manuel Gómez
          </p>
          <p className="text-gray-700 text-xs">
            Escuela Normal Superior N.º 9 y Anexo Comercial Juan XXIII
          </p>
        </div>
      </div>
    </footer>
  )
}
