import { ArrowRight, Clock, MapPin } from 'lucide-react'
import { WA_LINK } from '@/App'

const routes = [
  {
    origin: 'Ciudad de México',
    destination: 'Guadalajara',
    time: '6–8 h',
    distance: '~540 km',
    tag: 'Más solicitada',
    tagColor: 'bg-sky-100 text-sky-700',
    accent: 'text-sky-600',
    border: 'border-sky-200/60',
  },
  {
    origin: 'Ciudad de México',
    destination: 'Monterrey',
    time: '10–12 h',
    distance: '~900 km',
    tag: 'Alta demanda',
    tagColor: 'bg-indigo-100 text-indigo-700',
    accent: 'text-indigo-600',
    border: 'border-indigo-200/60',
  },
  {
    origin: 'Guadalajara',
    destination: 'Monterrey',
    time: '8–10 h',
    distance: '~740 km',
    tag: 'Ruta norte',
    tagColor: 'bg-violet-100 text-violet-700',
    accent: 'text-violet-600',
    border: 'border-violet-200/60',
  },
  {
    origin: 'Ciudad de México',
    destination: 'Puebla',
    time: '1.5–2 h',
    distance: '~130 km',
    tag: 'Entrega express',
    tagColor: 'bg-emerald-100 text-emerald-700',
    accent: 'text-emerald-600',
    border: 'border-emerald-200/60',
  },
  {
    origin: 'Ciudad de México',
    destination: 'Querétaro',
    time: '2.5–3 h',
    distance: '~220 km',
    tag: 'Bajío',
    tagColor: 'bg-amber-100 text-amber-700',
    accent: 'text-amber-600',
    border: 'border-amber-200/60',
  },
  {
    origin: 'Monterrey',
    destination: 'Tijuana',
    time: '18–20 h',
    distance: '~1 700 km',
    tag: 'Ruta larga',
    tagColor: 'bg-rose-100 text-rose-700',
    accent: 'text-rose-600',
    border: 'border-rose-200/60',
  },
  {
    origin: 'Ciudad de México',
    destination: 'Mérida',
    time: '18–22 h',
    distance: '~1 550 km',
    tag: 'Sureste',
    tagColor: 'bg-cyan-100 text-cyan-700',
    accent: 'text-cyan-600',
    border: 'border-cyan-200/60',
  },
  {
    origin: 'Veracruz',
    destination: 'Ciudad de México',
    time: '4–5 h',
    distance: '~320 km',
    tag: 'Puerto',
    tagColor: 'bg-teal-100 text-teal-700',
    accent: 'text-teal-600',
    border: 'border-teal-200/60',
  },
]

export default function Routes() {
  return (
    <section id="rutas" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-xs font-bold uppercase tracking-widest text-sky-500 mb-3">
            Rutas frecuentes
          </p>
          <h2 className="text-4xl font-extrabold text-slate-900">
            Principales destinos que cubrimos
          </h2>
          <p className="text-slate-500 mt-3 max-w-xl mx-auto">
            Operamos las rutas más demandadas de México. ¿No ves la tuya?
            Contáctanos — con gusto la cotizamos.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {routes.map((r) => (
            <div
              key={`${r.origin}-${r.destination}`}
              className={`glass glass-hover rounded-2xl p-6 border ${r.border} flex flex-col gap-4`}
            >
              {/* Tag */}
              <span className={`self-start text-xs font-semibold px-2.5 py-1 rounded-full ${r.tagColor}`}>
                {r.tag}
              </span>

              {/* Origin → Destination */}
              <div className="flex flex-col gap-1.5">
                <div className="flex items-center gap-1.5 text-sm font-semibold text-slate-700">
                  <MapPin className={`w-3.5 h-3.5 shrink-0 ${r.accent}`} />
                  {r.origin}
                </div>
                <ArrowRight className="w-4 h-4 text-slate-300 ml-1" />
                <div className="flex items-center gap-1.5 text-sm font-semibold text-slate-700">
                  <MapPin className={`w-3.5 h-3.5 shrink-0 ${r.accent}`} />
                  {r.destination}
                </div>
              </div>

              {/* Meta */}
              <div className="flex gap-2 flex-wrap">
                <span className="flex items-center gap-1 text-xs font-medium text-slate-500 bg-white/70 px-2.5 py-1 rounded-full">
                  <Clock className="w-3 h-3" />
                  {r.time}
                </span>
                <span className="text-xs font-medium text-slate-500 bg-white/70 px-2.5 py-1 rounded-full">
                  {r.distance}
                </span>
              </div>

              <a
                href={WA_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className={`mt-auto text-xs font-semibold ${r.accent} hover:underline`}
              >
                Cotizar esta ruta →
              </a>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-10 text-center">
          <a
            href={WA_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 glass glass-hover text-slate-700 font-semibold px-7 py-3.5 rounded-2xl text-sm"
          >
            <MapPin className="w-4 h-4 text-sky-500" />
            Consultar ruta personalizada
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  )
}
