import { Briefcase, TrendingUp, FileText, Cpu } from 'lucide-react'

const rutas = [
  {
    icon: Briefcase,
    color: 'bg-blue-600',
    light: 'bg-blue-50 border-blue-100',
    iconBg: 'bg-blue-100',
    iconColor: 'text-blue-700',
    number: '01',
    title: 'Empleabilidad y mundo del trabajo',
    steps: [
      'Cursos de empleabilidad',
      'CV digital',
      'Entrevista laboral',
      'Ciudadanía digital',
      'Prácticas profesionalizantes',
    ],
  },
  {
    icon: TrendingUp,
    color: 'bg-accent-600',
    light: 'bg-green-50 border-green-100',
    iconBg: 'bg-green-100',
    iconColor: 'text-green-700',
    number: '02',
    title: 'Emprendimiento y gestión',
    steps: [
      'Plan de negocio',
      'Gestión 360 Emprende',
      'Costos',
      'Ingresos y egresos',
      'Toma de decisiones',
    ],
  },
  {
    icon: FileText,
    color: 'bg-highlight-500',
    light: 'bg-orange-50 border-orange-100',
    iconBg: 'bg-orange-100',
    iconColor: 'text-orange-700',
    number: '03',
    title: 'Cultura fiscal y ciudadanía económica',
    steps: [
      'Educación tributaria',
      'Tribut.Ar',
      'Facturación simulada',
      'Obligaciones fiscales básicas',
      'Responsabilidad ciudadana',
    ],
  },
  {
    icon: Cpu,
    color: 'bg-purple-600',
    light: 'bg-purple-50 border-purple-100',
    iconBg: 'bg-purple-100',
    iconColor: 'text-purple-700',
    number: '04',
    title: 'Formación técnica aplicada',
    steps: [
      'Administración',
      'Finanzas personales',
      'Organización de datos',
      'Simulaciones',
      'Certificación de trayectos',
    ],
  },
]

export default function RutasFormativas() {
  return (
    <section id="rutas" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block bg-highlight-100 text-highlight-600 text-xs font-semibold px-4 py-1.5 rounded-full uppercase tracking-wider mb-4">
            Rutas formativas sugeridas
          </span>
          <h2 className="text-4xl sm:text-5xl font-black text-primary-900 leading-tight">
            Cuatro caminos,<br className="hidden sm:block" /> múltiples destinos
          </h2>
          <p className="mt-4 text-gray-500 text-lg">
            El ecosistema GESTAR permite construir recorridos formativos adaptados
            a los intereses y proyectos de cada estudiante.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-6">
          {rutas.map(({ icon: Icon, color, light, iconBg, iconColor, number, title, steps }) => (
            <div
              key={title}
              className={`group relative bg-white border ${light} rounded-3xl overflow-hidden shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300`}
            >
              {/* Top accent bar */}
              <div className={`h-1.5 ${color}`} />

              <div className="p-7">
                {/* Number */}
                <span className="text-xs font-black text-gray-300 tracking-widest mb-4 block">
                  {number}
                </span>

                {/* Icon */}
                <span className={`inline-flex w-12 h-12 items-center justify-center rounded-xl ${iconBg} mb-4`}>
                  <Icon size={22} className={iconColor} />
                </span>

                {/* Title */}
                <h3 className="font-black text-gray-900 text-base leading-snug mb-5">{title}</h3>

                {/* Steps */}
                <ol className="space-y-2.5">
                  {steps.map((step, idx) => (
                    <li key={step} className="flex items-center gap-3">
                      <span className={`flex-shrink-0 w-5 h-5 rounded-full ${color} text-white text-[10px] font-bold flex items-center justify-center`}>
                        {idx + 1}
                      </span>
                      <span className="text-gray-700 text-sm">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
