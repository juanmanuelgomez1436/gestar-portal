import { BookOpen, BarChart2, Network, Layers, TrendingUp } from 'lucide-react'

const pillars = [
  {
    icon: BookOpen,
    title: 'Formación autoasistida',
    desc: 'Cursos y módulos progresivos para el aprendizaje autónomo del estudiante.',
  },
  {
    icon: BarChart2,
    title: 'Simulación práctica',
    desc: 'Entornos seguros para practicar administración, gestión fiscal y emprendimiento.',
  },
  {
    icon: Network,
    title: 'Trayectos integrados',
    desc: 'Recorridos formativos que conectan teoría, práctica y evidencias institucionales.',
  },
  {
    icon: TrendingUp,
    title: 'Proyección profesional',
    desc: 'Preparación para el mundo del trabajo, estudios superiores y emprendimiento.',
  },
]

export default function QueEsGestar() {
  return (
    <section id="ecosistema" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block bg-primary-100 text-primary-700 text-xs font-semibold px-4 py-1.5 rounded-full uppercase tracking-wider mb-4">
            ¿Qué es GESTAR?
          </span>
          <h2 className="text-4xl sm:text-5xl font-black text-primary-900 leading-tight mb-6">
            Un ecosistema, no una app aislada
          </h2>
          <p className="text-gray-600 text-lg leading-relaxed">
            Un modelo institucional que articula cursos autoasistidos, simuladores
            administrativos y trayectos de aprendizaje progresivos para el ciclo superior
            técnico. No reemplaza la cursada formal: la potencia, la contextualiza y la
            conecta con la práctica real.
          </p>
        </div>

        {/* Highlight quote */}
        <div className="relative bg-gradient-to-r from-primary-900 to-primary-800 rounded-3xl p-8 sm:p-12 mb-16 overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-accent-500/10 rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-highlight-500/10 rounded-full translate-y-1/2 -translate-x-1/2" />
          <div className="relative text-center">
            <Layers size={40} className="text-accent-400 mx-auto mb-6" />
            <blockquote className="text-white text-xl sm:text-2xl font-semibold leading-relaxed max-w-3xl mx-auto">
              "No se trata de una plataforma aislada, sino de un modelo institucional
              que conecta formación, práctica, seguimiento y proyección profesional."
            </blockquote>
          </div>
        </div>

        {/* Pillars */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="group bg-gray-50 hover:bg-primary-50 border border-gray-200 hover:border-primary-200 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
            >
              <span className="inline-flex w-12 h-12 items-center justify-center rounded-xl bg-primary-100 group-hover:bg-primary-200 transition-colors mb-4">
                <Icon size={22} className="text-primary-700" />
              </span>
              <h3 className="font-bold text-primary-900 mb-2">{title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
