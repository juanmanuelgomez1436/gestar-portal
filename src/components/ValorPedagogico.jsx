import { Brain, Cpu, GraduationCap, Repeat2, GitBranch, Lightbulb } from 'lucide-react'

const pillars = [
  {
    icon: Brain,
    color: 'bg-purple-600',
    label: 'Neuro',
    title: 'El cerebro aprende haciendo',
    desc: 'La neurociencia del aprendizaje demuestra que la práctica activa, los ciclos de error-corrección y la carga cognitiva gradual consolidan redes neuronales más que la exposición pasiva a contenidos. GESTAR diseña cada módulo respetando esa lógica.',
  },
  {
    icon: Cpu,
    color: 'bg-accent-600',
    label: 'Tecno',
    title: 'Tecnología como andamiaje cognitivo',
    desc: 'Las herramientas digitales no son fines en sí mismas: funcionan como scaffolding. Reducen la ansiedad ante el error, ofrecen retroalimentación inmediata y permiten al estudiante explorar sin consecuencias reales, lo que libera recursos cognitivos para el pensamiento de orden superior.',
  },
  {
    icon: GraduationCap,
    color: 'bg-primary-700',
    label: 'Pedagógico',
    title: 'Aprendizaje situado y progresivo',
    desc: 'Los saberes se organizan desde el contexto real del estudiante técnico. La progresión por trayectos permite construir desde lo concreto a lo abstracto, desde la simulación a la toma de decisiones, respetando los ritmos individuales de apropiación.',
  },
]

const principles = [
  { icon: Repeat2,    text: 'Práctica iterativa que fortalece la memoria a largo plazo.' },
  { icon: GitBranch,  text: 'Rutas adaptables según el proyecto de vida del estudiante.' },
  { icon: Lightbulb,  text: 'Motivación intrínseca sostenida por el logro progresivo.' },
]

export default function ValorPedagogico() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block bg-primary-100 text-primary-700 text-xs font-semibold px-4 py-1.5 rounded-full uppercase tracking-wider mb-4">
            Modelo Neuro-Tecno-Pedagógico
          </span>
          <h2 className="text-4xl sm:text-5xl font-black text-primary-900 leading-tight mb-5">
            Diseñado desde cómo aprende el cerebro
          </h2>
          <p className="text-gray-500 text-lg leading-relaxed">
            GESTAR no aplica tecnología sobre contenidos preexistentes. Parte de principios
            de la neurociencia del aprendizaje para diseñar experiencias donde la práctica,
            el error y la reflexión son el centro del proceso formativo.
          </p>
        </div>

        {/* Three-pillar triptych */}
        <div className="grid lg:grid-cols-3 gap-6 mb-14">
          {pillars.map(({ icon: Icon, color, label, title, desc }) => (
            <div
              key={label}
              className="group relative bg-gray-50 border border-gray-200 rounded-3xl p-8 hover:-translate-y-1 hover:shadow-lg transition-all duration-300 overflow-hidden"
            >
              <div className="absolute top-0 left-0 right-0 h-1 rounded-t-3xl opacity-80" style={{}} />
              <div className={`inline-flex w-12 h-12 items-center justify-center rounded-xl ${color} mb-5`}>
                <Icon size={22} className="text-white" />
              </div>
              <span className={`inline-block text-xs font-black uppercase tracking-widest ${color.replace('bg-', 'text-')} mb-2`}>
                {label}
              </span>
              <h3 className="text-lg font-black text-gray-900 mb-3 leading-snug">{title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>

        {/* Three supporting principles */}
        <div className="grid sm:grid-cols-3 gap-4 mb-14">
          {principles.map(({ icon: Icon, text }) => (
            <div
              key={text}
              className="flex items-start gap-3 bg-primary-50 border border-primary-100 rounded-2xl px-5 py-4"
            >
              <Icon size={18} className="text-primary-600 flex-shrink-0 mt-0.5" />
              <p className="text-gray-700 text-sm leading-relaxed">{text}</p>
            </div>
          ))}
        </div>

        {/* Highlight phrase */}
        <div className="text-center bg-gradient-to-r from-primary-900 to-primary-800 rounded-3xl py-12 px-8">
          <p className="text-2xl sm:text-3xl font-black text-white max-w-3xl mx-auto leading-tight">
            "Cuando el entorno digital está bien diseñado, el estudiante no percibe que está
            aprendiendo —{' '}
            <span className="text-accent-400">percibe que está resolviendo.</span>"
          </p>
        </div>

      </div>
    </section>
  )
}
