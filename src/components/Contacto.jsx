import { User, MapPin, Mail } from 'lucide-react'

export default function Contacto() {
  return (
    <section id="contacto" className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="inline-block bg-primary-100 text-primary-700 text-xs font-semibold px-4 py-1.5 rounded-full uppercase tracking-wider mb-4">
            Contacto institucional
          </span>
          <h2 className="text-4xl sm:text-5xl font-black text-primary-900 leading-tight">
            ¿Querés saber más sobre el proyecto?
          </h2>
        </div>

        <div className="max-w-2xl mx-auto bg-gradient-to-br from-primary-50 to-accent-50 border border-primary-100 rounded-3xl p-10 shadow-sm text-center">
          <div className="w-20 h-20 rounded-2xl mx-auto mb-5 bg-primary-800 border-2 border-primary-700 overflow-hidden flex items-center justify-center">
            <img
              src="/FOTO PARA REFERENCIA DE AUTORIA.png"
              alt="Autor"
              className="w-full h-full object-cover"
              onError={e => {
                e.currentTarget.style.display = 'none'
                e.currentTarget.nextSibling.style.display = 'flex'
              }}
            />
            <span className="hidden w-full h-full items-center justify-center">
              <User size={32} className="text-white/50" />
            </span>
          </div>

          <p className="text-primary-900 font-black text-xl mb-1">Juan Manuel Gómez</p>
          <p className="text-gray-500 text-sm mb-2">Docente e investigador en tecnología educativa</p>
          <div className="flex items-center justify-center gap-1.5 text-gray-400 text-xs mb-8">
            <MapPin size={12} />
            <span>ENS N.º 9 · Wanda, Misiones</span>
          </div>

          <a
            href="mailto:"
            className="inline-flex items-center gap-2 bg-primary-800 hover:bg-primary-900 text-white text-sm font-semibold px-6 py-3 rounded-xl transition-all duration-200 shadow-md"
          >
            <Mail size={16} />
            Solicitar información
          </a>
          <p className="text-gray-400 text-xs mt-4">
            Consultas sobre el proyecto, usos institucionales o transferencia del modelo.
          </p>
        </div>
      </div>
    </section>
  )
}
