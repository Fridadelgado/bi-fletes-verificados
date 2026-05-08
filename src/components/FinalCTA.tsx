import { MessageCircle, Phone } from 'lucide-react'
import { WA_LINK } from '@/App'

export default function FinalCTA() {
  return (
    <section className="py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="relative overflow-hidden glass-strong rounded-3xl p-12 lg:p-16 text-center">
          {/* Decorative inner orb */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-radial from-sky-200/40 to-transparent rounded-full blur-3xl" />
          </div>

          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-2 mb-6">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-xs font-semibold text-slate-600 uppercase tracking-widest">
                Disponible ahora
              </span>
            </div>

            <h2 className="text-4xl lg:text-5xl font-extrabold text-slate-900 mb-5 leading-tight">
              ¿Listo para mover tu carga?
            </h2>

            <p className="text-lg text-slate-600 mb-10 max-w-lg mx-auto">
              Cotización gratuita en menos de 10 minutos. Con Carta Porte incluida y atención directa.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href={WA_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold px-10 py-4 rounded-2xl shadow-lg shadow-green-200 transition-all hover:shadow-green-300 hover:-translate-y-0.5 text-base"
              >
                <MessageCircle className="w-5 h-5" />
                Cotizar por WhatsApp
              </a>
              <a
                href="tel:+521XXXXXXXXXX"
                className="flex items-center justify-center gap-2 glass glass-hover text-slate-700 font-semibold px-10 py-4 rounded-2xl text-base"
              >
                <Phone className="w-4 h-4" />
                Llamar ahora
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
