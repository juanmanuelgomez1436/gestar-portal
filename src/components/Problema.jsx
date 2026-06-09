import { AlertCircle, CheckCircle2 } from 'lucide-react'

const problems = [
  'Recursos digitales dispersos, sin un punto de acceso unificado.',
  'Actividades prácticas sin continuidad entre sí ni entre años.',
  'Falta de trazabilidad de los aprendizajes complementarios.',
  'Transición débil hacia prácticas profesionalizantes, empleo o estudios superiores.',
  'Dificultad para integrar teoría, práctica y certificación en un mismo recorrido.',
]

const solutions = [
  'Centraliza accesos a cursos, simuladores y recursos en un solo portal.',
  'Ordena recorridos formativos con progresión clara.',
  'Integra cursos autoasistidos y simuladores administrativos.',
  'Favorece la autonomía del estudiante en su propio ritmo.',
  'Permite proyectar evidencias institucionales de aprendizaje.',
  'Aporta una experiencia digital situada, práctica y transferible.',
]

export default function Problema() {
  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block bg-highlight-100 text-highlight-600 text-xs font-semibold px-4 py-1.5 rounded-full uppercase tracking-wider mb-4">
            El problema que busca resolver
          </span>
          <h2 className="text-4xl sm:text-5xl font-black text-primary-900 leading-tight">
            Diagnóstico y respuesta
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Problems */}
          <div className="bg-white border border-red-100 rounded-3xl p-8 shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <span className="w-10 h-10 rounded-xl bg-red-50 flex items-center justify-center">
                <AlertCircle size={20} className="text-red-500" />
              </span>
              <h3 className="text-xl font-bold text-gray-900">Problemas identificados</h3>
            </div>
            <ul className="space-y-4">
              {problems.map((p, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="flex-shrink-0 mt-1 w-5 h-5 rounded-full bg-red-100 flex items-center justify-center">
                    <span className="w-2 h-2 rounded-full bg-red-400" />
                  </span>
                  <span className="text-gray-700 text-sm leading-relaxed">{p}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Solutions */}
          <div className="bg-white border border-accent-200 rounded-3xl p-8 shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <span className="w-10 h-10 rounded-xl bg-accent-50 flex items-center justify-center">
                <CheckCircle2 size={20} className="text-accent-600" />
              </span>
              <h3 className="text-xl font-bold text-gray-900">La respuesta de GESTAR</h3>
            </div>
            <ul className="space-y-4">
              {solutions.map((s, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle2 size={18} className="flex-shrink-0 mt-0.5 text-accent-500" />
                  <span className="text-gray-700 text-sm leading-relaxed">{s}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
