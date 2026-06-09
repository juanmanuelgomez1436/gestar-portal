import { BookOpen, Briefcase, Receipt, ExternalLink } from 'lucide-react'

const accesos = [
  {
    icon: BookOpen,
    title: 'Campus Virtual GESTAR',
    desc: 'Cursos autoasistidos y módulos formativos progresivos.',
    url: 'https://campus-virtual-ens9-smoky.vercel.app/',
    gradient: 'from-primary-700 to-primary-900',
    btn: 'Ingresar al Campus',
  },
  {
    icon: Briefcase,
    title: 'Gestión 360 Emprende',
    desc: 'Gestión administrativa de proyectos y emprendimientos.',
    url: 'https://gestion-360-emprende.vercel.app/',
    gradient: 'from-accent-600 to-accent-800',
    btn: 'Abrir Gestión 360',
  },
  {
    icon: Receipt,
    title: 'Tribut.Ar',
    desc: 'Simulador fiscal educativo con datos ficticios.',
    url: 'https://tributar2026nuevo.vercel.app/',
    gradient: 'from-highlight-500 to-highlight-700',
    btn: 'Abrir Tribut.Ar',
  },
]

export default function AccesosRapidos() {
  return (
    <section id="accesos" className="py-24 bg-gray-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block bg-primary-100 text-primary-700 text-xs font-semibold px-4 py-1.5 rounded-full uppercase tracking-wider mb-4">
            Accesos rápidos
          </span>
          <h2 className="text-4xl sm:text-5xl font-black text-primary-900 leading-tight">
            Ingresá al ecosistema
          </h2>
          <p className="mt-4 text-gray-500 text-lg">
            Accedé directamente a cada herramienta desde aquí.
          </p>
        </div>

        <div className="grid sm:grid-cols-3 gap-6">
          {accesos.map(({ icon: Icon, title, desc, url, gradient, btn }) => (
            <a
              key={title}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="group block"
            >
              <div className={`bg-gradient-to-br ${gradient} rounded-3xl p-8 text-center h-full flex flex-col items-center justify-between gap-6 shadow-md hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300`}>
                <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center">
                  <Icon size={30} className="text-white" />
                </div>
                <div>
                  <h3 className="text-white font-black text-lg mb-2">{title}</h3>
                  <p className="text-white/70 text-sm leading-relaxed">{desc}</p>
                </div>
                <span className="inline-flex items-center gap-2 bg-white/20 hover:bg-white/30 text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition-colors">
                  {btn}
                  <ExternalLink size={14} />
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
