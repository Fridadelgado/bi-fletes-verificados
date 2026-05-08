import { ArrowRight, CheckCircle2, MessageCircle } from 'lucide-react'
import { WA_LINK } from '@/App'

const badges = [
  'Carta Porte incluida',
  'Cobertura nacional',
  'Respuesta en < 10 min',
]

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-16">
      <div className="max-w-6xl mx-auto px-6 py-24 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left — copy */}
          <div className="fade-up">
            {/* Pill badge */}
            <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-2 mb-8">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-xs font-semibold text-slate-600 uppercase tracking-widest">
                Disponible ahora en toda la república
              </span>
            </div>

            <h1 className="text-5xl lg:text-6xl font-extrabold text-slate-900 leading-[1.1] mb-6">
              Mueve tu carga a{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-500 to-indigo-500">
                cualquier punto
              </span>{' '}
              de México
            </h1>

            <p className="text-lg text-slate-600 leading-relaxed mb-8 max-w-lg">
              Con <strong className="text-slate-800">Carta Porte incluida</strong> en todos los traslados.
              Cotización honesta en menos de 10 minutos directamente por WhatsApp.
            </p>

            {/* Check badges */}
            <ul className="flex flex-wrap gap-3 mb-10">
              {badges.map((b) => (
                <li
                  key={b}
                  className="flex items-center gap-1.5 text-sm font-medium text-slate-700"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  {b}
                </li>
              ))}
            </ul>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={WA_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold px-8 py-4 rounded-2xl shadow-lg shadow-green-200 transition-all hover:shadow-green-300 hover:-translate-y-0.5 text-base"
              >
                <MessageCircle className="w-5 h-5" />
                Cotizar por WhatsApp
              </a>
              <a
                href="#servicios"
                className="flex items-center justify-center gap-2 glass glass-hover text-slate-700 font-semibold px-8 py-4 rounded-2xl text-base"
              >
                Ver servicios
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right — glass stats card */}
          <div className="hidden lg:flex justify-center">
            <div className="glass glass-strong rounded-3xl p-8 w-full max-w-sm space-y-6">
              <p className="text-xs font-bold uppercase tracking-widest text-sky-500 mb-2">
                Por qué elegirnos
              </p>

              {[
                { value: '4', label: 'Tipos de unidad disponibles', color: 'text-sky-500' },
                { value: '0', label: 'Incidentes en todos nuestros envíos', color: 'text-emerald-500' },
                { value: '10 min', label: 'Tiempo promedio de respuesta', color: 'text-indigo-500' },
                { value: '100%', label: 'Traslados con Carta Porte', color: 'text-amber-500' },
              ].map((stat) => (
                <div key={stat.label} className="flex items-center gap-4">
                  <div className={`text-3xl font-extrabold ${stat.color} w-24 shrink-0`}>
                    {stat.value}
                  </div>
                  <p className="text-sm text-slate-600 leading-snug">{stat.label}</p>
                </div>
              ))}

              <div className="pt-4 border-t border-white/60">
                <a
                  href={WA_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-center bg-sky-500 hover:bg-sky-600 text-white font-semibold py-3.5 rounded-xl transition-colors text-sm"
                >
                  Solicitar cotización gratis
                </a>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
