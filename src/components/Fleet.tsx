import { useState } from 'react'
import { MessageCircle, Thermometer, Package, Truck, CheckCircle2 } from 'lucide-react'
import { WA_LINK } from '@/App'

/* ── SVG truck illustrations ─────────────────────────────────────── */
function TruckRabon({ accent }: { accent: string }) {
  return (
    <svg viewBox="0 0 220 90" fill="none" className="w-full h-full">
      {/* cabin */}
      <rect x="10" y="28" width="52" height="38" rx="6" fill={accent} opacity=".9" />
      <rect x="14" y="32" width="22" height="16" rx="3" fill="white" opacity=".25" />
      {/* box */}
      <rect x="62" y="20" width="140" height="46" rx="4" fill={accent} opacity=".7" />
      <rect x="66" y="24" width="132" height="38" rx="2" fill="white" opacity=".06" />
      {/* chassis */}
      <rect x="10" y="62" width="192" height="8" rx="2" fill={accent} opacity=".5" />
      {/* wheels */}
      <circle cx="42" cy="76" r="12" fill="#1e293b" stroke={accent} strokeWidth="3" />
      <circle cx="42" cy="76" r="5" fill={accent} opacity=".5" />
      <circle cx="160" cy="76" r="12" fill="#1e293b" stroke={accent} strokeWidth="3" />
      <circle cx="160" cy="76" r="5" fill={accent} opacity=".5" />
      <circle cx="185" cy="76" r="12" fill="#1e293b" stroke={accent} strokeWidth="3" />
      <circle cx="185" cy="76" r="5" fill={accent} opacity=".5" />
    </svg>
  )
}

function TruckTorton({ accent }: { accent: string }) {
  return (
    <svg viewBox="0 0 240 90" fill="none" className="w-full h-full">
      {/* cabin */}
      <path d="M8 30 Q8 20 18 20 L62 20 L68 30 L68 66 L8 66 Z" fill={accent} opacity=".9" />
      <rect x="12" y="24" width="28" height="18" rx="3" fill="white" opacity=".25" />
      {/* trailer */}
      <rect x="68" y="14" width="162" height="52" rx="5" fill={accent} opacity=".65" />
      <rect x="72" y="18" width="154" height="44" rx="3" fill="white" opacity=".05" />
      {/* lines on trailer */}
      <line x1="130" y1="14" x2="130" y2="66" stroke="white" strokeWidth=".8" opacity=".12" />
      <line x1="175" y1="14" x2="175" y2="66" stroke="white" strokeWidth=".8" opacity=".12" />
      {/* chassis */}
      <rect x="8" y="64" width="222" height="7" rx="2" fill={accent} opacity=".45" />
      {/* wheels */}
      <circle cx="38" cy="77" r="11" fill="#1e293b" stroke={accent} strokeWidth="3" />
      <circle cx="38" cy="77" r="4.5" fill={accent} opacity=".5" />
      <circle cx="160" cy="77" r="11" fill="#1e293b" stroke={accent} strokeWidth="3" />
      <circle cx="160" cy="77" r="4.5" fill={accent} opacity=".5" />
      <circle cx="184" cy="77" r="11" fill="#1e293b" stroke={accent} strokeWidth="3" />
      <circle cx="184" cy="77" r="4.5" fill={accent} opacity=".5" />
      <circle cx="210" cy="77" r="11" fill="#1e293b" stroke={accent} strokeWidth="3" />
      <circle cx="210" cy="77" r="4.5" fill={accent} opacity=".5" />
    </svg>
  )
}

function TruckCajaSeca({ accent }: { accent: string }) {
  return (
    <svg viewBox="0 0 260 90" fill="none" className="w-full h-full">
      {/* cabin */}
      <path d="M6 32 Q6 18 20 18 L70 18 L76 32 L76 66 L6 66 Z" fill={accent} opacity=".9" />
      <rect x="10" y="22" width="32" height="20" rx="3" fill="white" opacity=".25" />
      <rect x="44" y="22" width="16" height="20" rx="3" fill="white" opacity=".15" />
      {/* trailer — tall box */}
      <rect x="76" y="10" width="176" height="56" rx="5" fill={accent} opacity=".6" />
      <rect x="80" y="14" width="168" height="48" rx="3" fill="white" opacity=".04" />
      {/* ribs */}
      {[110, 140, 170, 200, 228].map((x) => (
        <line key={x} x1={x} y1="10" x2={x} y2="66" stroke="white" strokeWidth=".7" opacity=".1" />
      ))}
      {/* chassis */}
      <rect x="6" y="64" width="246" height="7" rx="2" fill={accent} opacity=".4" />
      {/* wheels */}
      {[38, 168, 194, 220].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy="77" r="11" fill="#1e293b" stroke={accent} strokeWidth="3" />
          <circle cx={cx} cy="77" r="4.5" fill={accent} opacity=".5" />
        </g>
      ))}
    </svg>
  )
}

function TruckRefrigerado({ accent }: { accent: string }) {
  return (
    <svg viewBox="0 0 260 90" fill="none" className="w-full h-full">
      {/* cabin */}
      <path d="M6 32 Q6 18 20 18 L70 18 L76 32 L76 66 L6 66 Z" fill={accent} opacity=".9" />
      <rect x="10" y="22" width="32" height="20" rx="3" fill="white" opacity=".25" />
      <rect x="44" y="22" width="16" height="20" rx="3" fill="white" opacity=".15" />
      {/* refrigerated unit on top-front of trailer */}
      <rect x="76" y="6" width="30" height="14" rx="3" fill={accent} opacity=".8" />
      {/* trailer */}
      <rect x="76" y="10" width="176" height="56" rx="5" fill={accent} opacity=".55" />
      <rect x="80" y="14" width="168" height="48" rx="3" fill="white" opacity=".04" />
      {/* frost lines */}
      {[100, 124, 148, 172, 196, 220, 240].map((x) => (
        <line key={x} x1={x} y1="10" x2={x} y2="66" stroke="white" strokeWidth=".5" opacity=".12" strokeDasharray="2 4" />
      ))}
      {/* cold icon hint */}
      <text x="148" y="44" textAnchor="middle" fontSize="18" fill="white" opacity=".15">❄</text>
      {/* chassis */}
      <rect x="6" y="64" width="246" height="7" rx="2" fill={accent} opacity=".4" />
      {/* wheels */}
      {[38, 168, 194, 220].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy="77" r="11" fill="#1e293b" stroke={accent} strokeWidth="3" />
          <circle cx={cx} cy="77" r="4.5" fill={accent} opacity=".5" />
        </g>
      ))}
    </svg>
  )
}

/* ── data ─────────────────────────────────────────────────────────── */
const vehicles = [
  {
    id: 'RB',
    name: 'Rabón',
    tagline: 'Ágil en ciudad',
    capacity: '3.5 t',
    volume: '20 m³',
    axles: 2,
    length: '7 m',
    ideal: 'Distribución local y última milla: muebles, electrodomésticos y carga mediana dentro de zonas urbanas.',
    useCases: ['Distribución urbana', 'Mueblería', 'Electrodomésticos'],
    accentHex: '#38bdf8',
    accentClass: 'text-sky-400',
    borderClass: 'border-sky-500/40',
    gradientFrom: 'from-sky-500/20',
    barColor: 'bg-sky-500',
    capacityPct: 25,
    Icon: Truck,
    Illustration: TruckRabon,
  },
  {
    id: 'TR',
    name: 'Tortón',
    tagline: 'Fuerza regional',
    capacity: '14 t',
    volume: '60 m³',
    axles: 3,
    length: '12 m',
    ideal: 'Manufactura, construcción y distribución regional donde se requiere mayor peso y volumen.',
    useCases: ['Manufactura', 'Construcción', 'Distribución regional'],
    accentHex: '#818cf8',
    accentClass: 'text-indigo-400',
    borderClass: 'border-indigo-500/40',
    gradientFrom: 'from-indigo-500/20',
    barColor: 'bg-indigo-500',
    capacityPct: 55,
    Icon: Truck,
    Illustration: TruckTorton,
  },
  {
    id: 'CS',
    name: 'Caja Seca',
    tagline: 'Máxima capacidad',
    capacity: '22 t',
    volume: '90 m³',
    axles: 5,
    length: '18 m',
    ideal: 'Mercancía general, textil y electrónica protegida del clima para traslados de largo alcance.',
    useCases: ['Textil', 'Electrónica', 'Carga general'],
    accentHex: '#a78bfa',
    accentClass: 'text-violet-400',
    borderClass: 'border-violet-500/40',
    gradientFrom: 'from-violet-500/20',
    barColor: 'bg-violet-500',
    capacityPct: 85,
    Icon: Package,
    Illustration: TruckCajaSeca,
  },
  {
    id: 'RF',
    name: 'Refrigerado',
    tagline: 'Temperatura controlada',
    capacity: '20 t',
    volume: 'T° controlada',
    axles: 5,
    length: '18 m',
    ideal: 'Alimentos frescos, lácteos, productos farmacéuticos y cualquier carga que requiera cadena de frío.',
    useCases: ['Alimentos frescos', 'Farmacéutico', 'Lácteos'],
    accentHex: '#34d399',
    accentClass: 'text-emerald-400',
    borderClass: 'border-emerald-500/40',
    gradientFrom: 'from-emerald-500/20',
    barColor: 'bg-emerald-500',
    capacityPct: 75,
    Icon: Thermometer,
    Illustration: TruckRefrigerado,
  },
]

/* ── component ────────────────────────────────────────────────────── */
export default function Fleet() {
  const [selected, setSelected] = useState(vehicles[0])

  return (
    <section id="servicios" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-xs font-bold uppercase tracking-widest text-sky-500 mb-3">Nuestra flota</p>
          <h2 className="text-4xl font-extrabold text-slate-900">Una unidad para cada necesidad</h2>
          <p className="text-slate-500 mt-3 max-w-xl mx-auto">
            Selecciona el tipo de transporte que mejor se adapta a tu carga.
          </p>
        </div>

        {/* Dashboard shell */}
        <div className="rounded-3xl overflow-hidden border border-slate-700/60 shadow-2xl shadow-slate-900/30"
             style={{ background: 'linear-gradient(160deg, #0f172a 0%, #1e293b 100%)' }}>

          <div className="flex flex-col lg:flex-row min-h-[540px]">

            {/* ── Left: cards grid ──────────────────────────── */}
            <div className="lg:w-[52%] p-6 border-r border-slate-700/50">

              {/* Top bar */}
              <div className="flex items-center justify-between mb-5">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-widest text-slate-500 mb-0.5">Flota disponible</p>
                  <p className="text-lg font-bold text-white">Tipos de unidad</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-xs font-semibold text-emerald-400">Disponible ahora</span>
                </div>
              </div>

              {/* Grid */}
              <div className="grid grid-cols-2 gap-3">
                {vehicles.map((v) => {
                  const isActive = v.id === selected.id
                  return (
                    <button
                      key={v.id}
                      onClick={() => setSelected(v)}
                      className={`relative text-left rounded-2xl p-4 border transition-all duration-300 cursor-pointer
                        ${isActive
                          ? `${v.borderClass} bg-gradient-to-br ${v.gradientFrom} to-transparent shadow-lg`
                          : 'border-slate-700/50 bg-slate-800/50 hover:bg-slate-700/40 hover:border-slate-600/60'
                        }`}
                    >
                      {/* Active indicator */}
                      {isActive && (
                        <span className={`absolute top-3 right-3 text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-900/60 ${v.accentClass}`}>
                          Seleccionado
                        </span>
                      )}

                      {/* Illustration */}
                      <div className="h-20 mb-3 px-2 flex items-end">
                        <v.Illustration accent={v.accentHex} />
                      </div>

                      {/* Info */}
                      <p className={`text-sm font-bold mb-0.5 ${isActive ? v.accentClass : 'text-slate-300'}`}>
                        {v.name}
                      </p>
                      <p className="text-[11px] text-slate-500 mb-2">{v.tagline}</p>

                      <div className="flex gap-2 flex-wrap">
                        <span className="text-[10px] font-semibold text-slate-400 bg-slate-900/60 px-2 py-0.5 rounded-full">
                          {v.capacity}
                        </span>
                        <span className="text-[10px] font-semibold text-slate-400 bg-slate-900/60 px-2 py-0.5 rounded-full">
                          {v.volume}
                        </span>
                      </div>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* ── Right: detail panel ───────────────────────── */}
            <div className="lg:w-[48%] p-6 flex flex-col gap-5">

              {/* Unit header */}
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-widest text-slate-500 mb-1">
                    Unidad — {selected.id}
                  </p>
                  <h3 className={`text-2xl font-extrabold ${selected.accentClass}`}>{selected.name}</h3>
                  <p className="text-slate-400 text-sm mt-1">{selected.tagline}</p>
                </div>
                <a
                  href={WA_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 bg-[#25D366] hover:bg-[#1ebe5d] text-white text-xs font-bold px-4 py-2.5 rounded-xl transition-colors shrink-0"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  Cotizar
                </a>
              </div>

              {/* Capacity bar */}
              <div className="bg-slate-800/70 rounded-2xl p-5 border border-slate-700/40">
                <p className="text-[11px] font-bold uppercase tracking-widest text-slate-500 mb-3">
                  Capacidad de carga
                </p>
                <div className="flex items-end gap-3 mb-3">
                  <span className={`text-4xl font-extrabold ${selected.accentClass}`}>
                    {selected.capacity}
                  </span>
                  <span className="text-slate-500 text-sm mb-1">máx. peso</span>
                </div>
                <div className="w-full h-3 bg-slate-700 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-700 ${selected.barColor}`}
                    style={{ width: `${selected.capacityPct}%` }}
                  />
                </div>
                <div className="flex justify-between mt-1.5">
                  <span className="text-[10px] text-slate-600">0 t</span>
                  <span className="text-[10px] text-slate-600">22 t</span>
                </div>
              </div>

              {/* Specs grid */}
              <div className="grid grid-cols-3 gap-3">
                {[
                  { label: 'Volumen', value: selected.volume },
                  { label: 'Longitud', value: selected.length },
                  { label: 'Ejes', value: `${selected.axles} ejes` },
                ].map((s) => (
                  <div key={s.label} className="bg-slate-800/70 rounded-xl p-3.5 border border-slate-700/40 text-center">
                    <p className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider mb-1">{s.label}</p>
                    <p className={`text-sm font-bold ${selected.accentClass}`}>{s.value}</p>
                  </div>
                ))}
              </div>

              {/* Description */}
              <div className="bg-slate-800/50 rounded-2xl p-4 border border-slate-700/30 flex-1">
                <p className="text-[11px] font-bold uppercase tracking-widest text-slate-500 mb-2">Ideal para</p>
                <p className="text-sm text-slate-300 leading-relaxed mb-4">{selected.ideal}</p>
                <div className="flex flex-wrap gap-2">
                  {selected.useCases.map((u) => (
                    <span key={u} className="flex items-center gap-1 text-[11px] font-semibold text-slate-400 bg-slate-900/60 px-2.5 py-1 rounded-full border border-slate-700/40">
                      <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                      {u}
                    </span>
                  ))}
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
