import { MapPin, Building2, Network, ArrowRight } from 'lucide-react'

const targets = [
  { label: 'Otras escuelas técnicas',                icon: Building2 },
  { label: 'Institutos superiores',                  icon: Building2 },
  { label: 'Programas de capacitación',              icon: Network },
  { label: 'Organizaciones con formación interna',   icon: Network },
  { label: 'Proyectos de innovación educativa digital', icon: Network },
]

const steps = [
  'Diagnosticar necesidades formativas.',
  'Diseñar cursos complementarios.',
  'Vincular simuladores administrativos.',
  'Ordenar recorridos formativos.',
  'Registrar evidencias de aprendizaje.',
  'Certificar trayectos.',
  'Ajustar y escalar la propuesta.',
]

export default function ValorInstitucional() {
  return (
    <section id="institucional" className="py-24 bg-primary-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block bg-white/10 text-accent-400 text-xs font-semibold px-4 py-1.5 rounded-full uppercase tracking-wider mb-4">
            Valor institucional y proyección
          </span>
          <h2 className="text-4xl sm:text-5xl font-black text-white leading-tight mb-6">
            Nace situado,<br className="hidden sm:block" /> puede crecer en red
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start mb-16">
          {/* Origin */}
          <div>
            <div className="flex items-start gap-4 bg-white/5 border border-white/10 rounded-2xl p-6 mb-6">
              <MapPin size={24} className="text-accent-400 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="text-white font-bold mb-1">Institución de origen</h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  Escuela Normal Superior N.º 9 y Anexo Comercial Juan XXIII
                  <br />
                  <span className="text-accent-400 font-medium">Wanda, Misiones</span>
                </p>
              </div>
            </div>

            <p className="text-gray-400 text-base leading-relaxed mb-6">
              El proyecto surge de la necesidad concreta de una institución educativa técnica
              de articular recursos digitales, prácticas situadas y trayectos formativos para
              sus estudiantes del ciclo superior. Pero su diseño modular y tecnológico lo hace
              <strong className="text-white"> transferible a cualquier institución similar</strong>.
            </p>

            <h3 className="text-white font-bold mb-4">Puede proyectarse hacia:</h3>
            <ul className="space-y-3">
              {targets.map(({ label, icon: Icon }) => (
                <li key={label} className="flex items-center gap-3">
                  <span className="w-7 h-7 rounded-lg bg-accent-500/20 flex items-center justify-center">
                    <Icon size={14} className="text-accent-400" />
                  </span>
                  <span className="text-gray-300 text-sm">{label}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Transferable model */}
          <div className="bg-white/5 border border-white/10 rounded-3xl p-8">
            <h3 className="text-white font-black text-xl mb-2">Modelo transferible</h3>
            <p className="text-gray-500 text-sm mb-8">Pasos para replicar el ecosistema en otra institución</p>

            <div className="space-y-3">
              {steps.map((step, i) => (
                <div key={step} className="flex items-center gap-4">
                  <span className="flex-shrink-0 w-8 h-8 rounded-xl bg-accent-500/20 border border-accent-500/30 text-accent-400 text-xs font-black flex items-center justify-center">
                    {i + 1}
                  </span>
                  <div className="flex-1 flex items-center gap-2">
                    <span className="text-gray-300 text-sm">{step}</span>
                  </div>
                  {i < steps.length - 1 && (
                    <ArrowRight size={12} className="text-gray-700 flex-shrink-0 rotate-90 hidden" />
                  )}
                </div>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-white/10">
              <p className="text-accent-400 text-sm font-semibold text-center">
                Un modelo institucional abierto, progresivo y escalable
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
