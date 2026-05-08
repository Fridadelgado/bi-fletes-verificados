import { FileCheck, DollarSign, Headphones } from 'lucide-react'

const reasons = [
  {
    icon: FileCheck,
    title: 'Carta Porte garantizada',
    desc: 'Todos nuestros traslados cuentan con Carta Porte, cumpliendo al 100% con las disposiciones del SAT. Sin multas, sin riesgos para tu empresa.',
    highlight: 'Obligatoria desde 2022 — nosotros ya la incluimos.',
    color: 'text-sky-500',
    bg: 'bg-sky-50',
    highlightColor: 'text-sky-600 bg-sky-50/80',
  },
  {
    icon: DollarSign,
    title: 'Precio justo y transparente',
    desc: 'Cotizamos de forma honesta desde el primer mensaje. Sin costos ocultos, sin sorpresas al final. El precio que acordamos es el precio que pagas.',
    highlight: 'Cotización gratuita en menos de 10 minutos.',
    color: 'text-emerald-500',
    bg: 'bg-emerald-50',
    highlightColor: 'text-emerald-600 bg-emerald-50/80',
  },
  {
    icon: Headphones,
    title: 'Atención directa y personal',
    desc: 'Hablas directamente con quien toma decisiones. Sin call centers, sin tiempos de espera. El mismo trato que le damos a cada uno de nuestros clientes.',
    highlight: 'Comunicación directa por WhatsApp en todo momento.',
    color: 'text-indigo-500',
    bg: 'bg-indigo-50',
    highlightColor: 'text-indigo-600 bg-indigo-50/80',
  },
]

export default function WhyUs() {
  return (
    <section className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-xs font-bold uppercase tracking-widest text-sky-500 mb-3">
            Diferenciadores
          </p>
          <h2 className="text-4xl font-extrabold text-slate-900">
            ¿Por qué elegir Logistics?
          </h2>
          <p className="text-slate-500 mt-3 max-w-lg mx-auto">
            No somos una app anónima. Somos personas comprometidas con mover tu negocio.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {reasons.map((r) => (
            <div key={r.title} className="glass glass-hover rounded-2xl p-8 flex flex-col">
              <div className={`w-12 h-12 rounded-xl ${r.bg} flex items-center justify-center mb-5`}>
                <r.icon className={`w-6 h-6 ${r.color}`} />
              </div>
              <h3 className="text-lg font-bold text-slate-800 mb-3">{r.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed flex-1">{r.desc}</p>
              <div className={`mt-5 text-xs font-semibold px-3 py-2 rounded-lg ${r.highlightColor}`}>
                {r.highlight}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
