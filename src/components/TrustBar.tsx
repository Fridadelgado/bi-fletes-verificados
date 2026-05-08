import { FileCheck, MapPin, Zap, ShieldCheck } from 'lucide-react'

const items = [
  {
    icon: FileCheck,
    title: 'Carta Porte incluida',
    desc: 'Cumplimos 100% con el SAT en cada traslado',
    color: 'text-sky-500',
    bg: 'bg-sky-50',
  },
  {
    icon: MapPin,
    title: 'Cobertura nacional',
    desc: 'Llegamos a cualquier estado de la república',
    color: 'text-indigo-500',
    bg: 'bg-indigo-50',
  },
  {
    icon: Zap,
    title: 'Respuesta en < 10 min',
    desc: 'Cotización directa por WhatsApp, sin esperas',
    color: 'text-amber-500',
    bg: 'bg-amber-50',
  },
  {
    icon: ShieldCheck,
    title: '0 incidentes registrados',
    desc: 'Transportistas con historial verificado',
    color: 'text-emerald-500',
    bg: 'bg-emerald-50',
  },
]

export default function TrustBar() {
  return (
    <section className="py-8 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="glass rounded-2xl px-6 py-6 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((item) => (
            <div key={item.title} className="flex items-start gap-3">
              <div className={`${item.bg} p-2.5 rounded-xl shrink-0`}>
                <item.icon className={`w-5 h-5 ${item.color}`} />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-800">{item.title}</p>
                <p className="text-xs text-slate-500 mt-0.5 leading-snug">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
