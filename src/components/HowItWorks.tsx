import { MessageCircle, Truck, FileCheck } from 'lucide-react'

const steps = [
  {
    number: '01',
    icon: MessageCircle,
    title: 'Cotiza por WhatsApp',
    desc: 'Cuéntanos origen, destino y tipo de carga. Te respondemos con precio y disponibilidad en menos de 10 minutos.',
    color: 'text-sky-500',
    bg: 'bg-sky-50',
    border: 'border-sky-200/50',
  },
  {
    number: '02',
    icon: Truck,
    title: 'Asignamos tu unidad',
    desc: 'Seleccionamos el vehículo ideal para tu tipo y volumen de carga. Sin complicaciones ni trámites engorrosos.',
    color: 'text-indigo-500',
    bg: 'bg-indigo-50',
    border: 'border-indigo-200/50',
  },
  {
    number: '03',
    icon: FileCheck,
    title: 'Entrega con Carta Porte',
    desc: 'Tu mercancía llega a tiempo con toda la documentación exigida por el SAT. Sin multas, sin sorpresas.',
    color: 'text-emerald-500',
    bg: 'bg-emerald-50',
    border: 'border-emerald-200/50',
  },
]

export default function HowItWorks() {
  return (
    <section id="como-funciona" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-xs font-bold uppercase tracking-widest text-sky-500 mb-3">
            Proceso
          </p>
          <h2 className="text-4xl font-extrabold text-slate-900">Así de sencillo</h2>
          <p className="text-slate-500 mt-3 max-w-lg mx-auto">
            Sin formularios complicados. Todo por WhatsApp, como debe ser.
          </p>
        </div>

        <div className="relative">
          {/* Connector line — desktop */}
          <div className="hidden lg:block absolute top-14 left-[calc(16.6%+2rem)] right-[calc(16.6%+2rem)] h-px bg-gradient-to-r from-sky-200 via-indigo-200 to-emerald-200 z-0" />

          <div className="grid lg:grid-cols-3 gap-8 relative z-10">
            {steps.map((step) => (
              <div key={step.number} className={`glass glass-hover rounded-2xl p-8 border ${step.border} text-center`}>
                <div className="relative inline-flex mb-6">
                  <div className={`w-14 h-14 rounded-2xl ${step.bg} flex items-center justify-center`}>
                    <step.icon className={`w-6 h-6 ${step.color}`} />
                  </div>
                  <span className={`absolute -top-2 -right-2 text-xs font-extrabold ${step.color} bg-white rounded-full w-6 h-6 flex items-center justify-center shadow-sm border border-white`}>
                    {step.number}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-slate-800 mb-3">{step.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
