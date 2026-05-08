import { MapPin } from 'lucide-react'

const hubs = [
  { city: 'Ciudad de México', desc: 'Hub principal', color: 'text-sky-600 bg-sky-50' },
  { city: 'Guadalajara', desc: 'Occidente', color: 'text-indigo-600 bg-indigo-50' },
  { city: 'Monterrey', desc: 'Norte', color: 'text-violet-600 bg-violet-50' },
  { city: 'Puebla', desc: 'Centro-sur', color: 'text-emerald-600 bg-emerald-50' },
  { city: 'Querétaro', desc: 'Bajío', color: 'text-amber-600 bg-amber-50' },
  { city: 'Tijuana', desc: 'Noroeste', color: 'text-rose-600 bg-rose-50' },
  { city: 'Mérida', desc: 'Sureste', color: 'text-cyan-600 bg-cyan-50' },
  { city: 'Veracruz', desc: 'Puerto', color: 'text-teal-600 bg-teal-50' },
]

export default function Coverage() {
  return (
    <section id="cobertura" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="glass rounded-3xl p-10 lg:p-16">
          <div className="grid lg:grid-cols-2 gap-12 items-center">

            {/* Left */}
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-sky-500 mb-3">
                Cobertura
              </p>
              <h2 className="text-4xl font-extrabold text-slate-900 mb-5">
                Llegamos a toda la república mexicana
              </h2>
              <p className="text-slate-600 leading-relaxed mb-6">
                Con nuestra red de transportistas operamos rutas nacionales desde los principales
                centros de distribución del país. Si tu ruta no aparece aquí, contáctanos —
                seguramente la cubrimos.
              </p>
              <div className="flex items-center gap-2 text-sm text-slate-600 glass rounded-xl px-4 py-3 w-fit">
                <MapPin className="w-4 h-4 text-sky-500" />
                ¿Tienes una ruta especial?{' '}
                <a
                  href="https://wa.me/521XXXXXXXXXX"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-sky-600 hover:underline"
                >
                  Consúltanos
                </a>
              </div>
            </div>

            {/* Right — city grid */}
            <div className="grid grid-cols-2 gap-3">
              {hubs.map((h) => (
                <div
                  key={h.city}
                  className="glass rounded-xl px-4 py-3.5 flex items-center gap-3"
                >
                  <MapPin className={`w-4 h-4 shrink-0 ${h.color.split(' ')[0]}`} />
                  <div>
                    <p className="text-sm font-semibold text-slate-800">{h.city}</p>
                    <p className="text-xs text-slate-500">{h.desc}</p>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}
