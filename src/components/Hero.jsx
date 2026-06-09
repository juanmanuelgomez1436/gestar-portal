import { BookOpen, BarChart2, GraduationCap, ArrowRight, ChevronDown } from 'lucide-react'

const badges = [
  { icon: BookOpen,      label: 'Cursos autoasistidos' },
  { icon: BarChart2,     label: 'Simuladores administrativos' },
  { icon: GraduationCap, label: 'Formación técnica aplicada' },
]

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center overflow-hidden bg-primary-950"
    >
      {/* Background gradient layers */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-950 via-primary-900 to-primary-800" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-accent-500/20 via-transparent to-transparent" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-highlight-500/10 via-transparent to-transparent" />

      {/* Decorative grid */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'linear-gradient(#fff 1px,transparent 1px),linear-gradient(90deg,#fff 1px,transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-28 lg:py-36 grid lg:grid-cols-2 gap-14 items-center">
        {/* Text column */}
        <div className="space-y-8">
          {/* Pill */}
          <span className="inline-flex items-center gap-2 bg-accent-500/20 border border-accent-500/40 text-accent-400 text-xs font-semibold px-4 py-1.5 rounded-full tracking-wider uppercase">
            Ecosistema Digital Educativo
          </span>

          <div className="space-y-4">
            <h1 className="text-6xl sm:text-7xl lg:text-8xl font-black text-white tracking-tight leading-none">
              GES
              <span className="text-accent-400">TAR</span>
            </h1>
            <p className="text-xl sm:text-2xl text-gray-300 font-medium leading-snug">
              Campus web de cursos autoasistidos
              <br className="hidden sm:block" /> y simuladores administrativos
            </p>
          </div>

          <p className="text-gray-400 text-base sm:text-lg leading-relaxed max-w-xl">
            Un ecosistema digital pensado para complementar la formación de
            estudiantes de la modalidad técnica en Gestión y Administración,
            integrando cursos autoasistidos, simuladores administrativos,
            práctica aplicada y certificación de trayectos formativos.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap gap-4">
            <a
              href="https://campus-virtual-ens9-smoky.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-accent-500 hover:bg-accent-600 text-white font-semibold px-6 py-3 rounded-xl transition-all duration-200 shadow-lg hover:shadow-accent-500/40 hover:-translate-y-0.5"
            >
              <BookOpen size={18} />
              Ingresar al Campus
            </a>
            <a
              href="#componentes"
              className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold px-6 py-3 rounded-xl transition-all duration-200 hover:-translate-y-0.5"
            >
              <BarChart2 size={18} />
              Ver simuladores
            </a>
            <a
              href="#ecosistema"
              className="inline-flex items-center gap-2 text-gray-400 hover:text-white font-medium px-6 py-3 rounded-xl transition-all duration-200"
            >
              Conocer el proyecto
              <ArrowRight size={16} />
            </a>
          </div>
        </div>

        {/* Card column */}
        <div className="flex justify-center lg:justify-end">
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8 w-full max-w-sm shadow-2xl">
            <p className="text-gray-400 text-xs uppercase tracking-widest font-semibold mb-6">
              Componentes del ecosistema
            </p>
            <div className="space-y-4">
              {badges.map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="flex items-center gap-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl px-5 py-4 transition-all duration-200 group"
                >
                  <span className="flex-shrink-0 w-10 h-10 rounded-xl bg-accent-500/20 border border-accent-500/30 flex items-center justify-center">
                    <Icon size={20} className="text-accent-400" />
                  </span>
                  <span className="text-white font-medium text-sm">{label}</span>
                </div>
              ))}
            </div>

            {/* Stats */}
            <div className="mt-8 grid grid-cols-3 gap-4 pt-6 border-t border-white/10">
              {[
                { value: '3', label: 'Apps' },
                { value: '4', label: 'Rutas' },
                { value: '∞', label: 'Posibilidades' },
              ].map(s => (
                <div key={s.label} className="text-center">
                  <div className="text-2xl font-black text-accent-400">{s.value}</div>
                  <div className="text-gray-500 text-xs font-medium mt-0.5">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#ecosistema"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-gray-500 hover:text-gray-300 transition-colors animate-bounce"
        aria-label="Bajar"
      >
        <ChevronDown size={28} />
      </a>
    </section>
  )
}
