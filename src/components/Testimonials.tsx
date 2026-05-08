import { Star } from 'lucide-react'

const testimonials = [
  {
    name: 'Carlos R.',
    company: 'Distribuidora Norte S.A.',
    role: 'Gerente de Logística',
    quote: 'Llevamos varios meses trabajando con Logistics y la diferencia es enorme. Siempre con Carta Porte, siempre a tiempo. La comunicación directa por WhatsApp lo hace todo más ágil.',
    initials: 'CR',
    color: 'from-sky-400 to-sky-600',
  },
  {
    name: 'Laura M.',
    company: 'Importaciones LM',
    role: 'Directora General',
    quote: 'Lo que más valoro es la rapidez. Mando mensaje y en menos de 10 minutos ya tengo mi cotización. Sin formularios, sin esperas. Así debe funcionar la logística.',
    initials: 'LM',
    color: 'from-indigo-400 to-indigo-600',
  },
  {
    name: 'Roberto A.',
    company: 'Frutas del Campo MX',
    role: 'Operaciones',
    quote: 'Pensé que encontrar transporte refrigerado confiable y con Carta Porte iba a ser difícil. No lo fue. Primer envío sin incidentes y con todos los papeles en orden.',
    initials: 'RA',
    color: 'from-emerald-400 to-emerald-600',
  },
]

export default function Testimonials() {
  return (
    <section className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-xs font-bold uppercase tracking-widest text-sky-500 mb-3">
            Testimonios
          </p>
          <h2 className="text-4xl font-extrabold text-slate-900">
            Lo que dicen nuestros clientes
          </h2>
          <p className="text-slate-500 mt-3">
            Empresas reales que ya confían en Logistics para mover su mercancía.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div key={t.name} className="glass glass-hover rounded-2xl p-7 flex flex-col">
              {/* Stars */}
              <div className="flex gap-0.5 mb-5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>

              <p className="text-sm text-slate-700 leading-relaxed flex-1 italic">
                "{t.quote}"
              </p>

              <div className="flex items-center gap-3 mt-6 pt-5 border-t border-white/60">
                <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center text-white text-sm font-bold shrink-0`}>
                  {t.initials}
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-800">{t.name}</p>
                  <p className="text-xs text-slate-500">{t.role} · {t.company}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
