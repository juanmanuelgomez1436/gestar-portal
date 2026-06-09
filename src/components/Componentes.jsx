import { BookOpen, Briefcase, Receipt, ExternalLink, Check } from 'lucide-react'

const apps = [
  {
    icon: BookOpen,
    color: 'from-primary-700 to-primary-900',
    badge: 'Campus Virtual',
    title: 'Campus Virtual GESTAR',
    description:
      'Espacio de cursos autoasistidos organizados por módulos progresivos. Permite presentar contenidos, actividades de verificación, recorridos formativos, recursos digitales y posibles certificaciones.',
    features: [
      'Cursos breves y progresivos',
      'Aprendizaje autónomo',
      'Módulos temáticos',
      'Formación complementaria',
      'Preparación para la vida académica, laboral y emprendedora',
    ],
    btn: 'Ingresar al Campus',
    url: 'https://campus-virtual-ens9-smoky.vercel.app/',
    accent: 'bg-primary-100 text-primary-700 border-primary-200',
    btnClass: 'bg-primary-700 hover:bg-primary-800 shadow-primary-700/20',
  },
  {
    icon: Briefcase,
    color: 'from-accent-600 to-accent-800',
    badge: 'Gestión y Emprendimiento',
    title: 'Gestión 360 Emprende',
    description:
      'Aplicación de gestión administrativa para proyectos escolares, microemprendimientos y simulaciones de negocios. Permite trabajar organización de datos, registro de operaciones, análisis de ingresos y egresos, costos y toma de decisiones.',
    features: [
      'Gestión de emprendimientos',
      'Registro de operaciones',
      'Organización administrativa',
      'Análisis de costos',
      'Simulación de decisiones comerciales',
    ],
    btn: 'Abrir Gestión 360',
    url: 'https://gestion-360-emprende.vercel.app/',
    accent: 'bg-accent-50 text-accent-700 border-accent-200',
    btnClass: 'bg-accent-600 hover:bg-accent-700 shadow-accent-500/20',
  },
  {
    icon: Receipt,
    color: 'from-highlight-500 to-highlight-700',
    badge: 'Simulador Fiscal',
    title: 'Tribut.Ar',
    description:
      'Simulador fiscal educativo orientado a la cultura tributaria, la inscripción fiscal simulada, la facturación educativa, la interpretación de obligaciones y la toma de decisiones en contextos administrativos ficticios.',
    features: [
      'Cultura fiscal',
      'Simulación tributaria',
      'Datos ficticios — entorno seguro',
      'Aprendizaje activo',
      'Comprensión de procesos fiscales básicos',
    ],
    btn: 'Abrir Tribut.Ar',
    url: 'https://tributar2026nuevo.vercel.app/',
    accent: 'bg-orange-50 text-orange-700 border-orange-200',
    btnClass: 'bg-highlight-500 hover:bg-highlight-600 shadow-highlight-500/20',
  },
]

export default function Componentes() {
  return (
    <section id="componentes" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block bg-primary-100 text-primary-700 text-xs font-semibold px-4 py-1.5 rounded-full uppercase tracking-wider mb-4">
            Componentes del ecosistema
          </span>
          <h2 className="text-4xl sm:text-5xl font-black text-primary-900 leading-tight">
            Tres herramientas,<br className="hidden sm:block" /> un solo ecosistema
          </h2>
          <p className="mt-4 text-gray-500 text-lg">
            Cada aplicación cumple un rol específico dentro del ecosistema y puede usarse
            de forma independiente o integrada en rutas formativas.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {apps.map(({ icon: Icon, color, badge, title, description, features, btn, url, accent, btnClass }) => (
            <div
              key={title}
              className="group flex flex-col bg-white border border-gray-200 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              {/* Card header */}
              <div className={`bg-gradient-to-br ${color} p-8`}>
                <span className={`inline-flex items-center text-xs font-semibold px-3 py-1 rounded-full border ${accent} mb-4`}>
                  {badge}
                </span>
                <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center mb-4">
                  <Icon size={28} className="text-white" />
                </div>
                <h3 className="text-xl font-black text-white leading-tight">{title}</h3>
              </div>

              {/* Card body */}
              <div className="flex flex-col flex-1 p-8">
                <p className="text-gray-600 text-sm leading-relaxed mb-6">{description}</p>

                <ul className="space-y-2.5 flex-1 mb-8">
                  {features.map(f => (
                    <li key={f} className="flex items-start gap-2.5">
                      <Check size={15} className="flex-shrink-0 mt-0.5 text-accent-500" />
                      <span className="text-gray-700 text-sm">{f}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center justify-center gap-2 ${btnClass} text-white font-semibold text-sm px-6 py-3 rounded-xl transition-all duration-200 shadow-lg`}
                >
                  {btn}
                  <ExternalLink size={15} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
