import { Truck, MessageCircle, Phone, Mail } from 'lucide-react'
import { WA_LINK } from '@/App'

const navLinks = [
  { label: 'Servicios', href: '#servicios' },
  { label: 'Cómo funciona', href: '#como-funciona' },
  { label: 'Cobertura', href: '#cobertura' },
]

export default function Footer() {
  return (
    <footer id="contacto" className="py-14 px-6 border-t border-white/40">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-10 mb-10">

          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-xl bg-sky-500 flex items-center justify-center">
                <Truck className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-lg tracking-tight text-slate-900">
                logistics<span className="text-sky-500">.</span>
              </span>
            </div>
            <p className="text-sm text-slate-500 leading-relaxed max-w-xs">
              Transporte de carga a toda la república mexicana con Carta Porte incluida.
            </p>
          </div>

          {/* Links */}
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4">
              Navegación
            </p>
            <ul className="space-y-2.5">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-sm text-slate-600 hover:text-sky-600 transition-colors"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4">
              Contacto
            </p>
            <ul className="space-y-3">
              <li>
                <a
                  href={WA_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 text-sm text-slate-600 hover:text-emerald-600 transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#25D366]" />
                  WhatsApp
                </a>
              </li>
              <li>
                <a
                  href="tel:+521XXXXXXXXXX"
                  className="flex items-center gap-2.5 text-sm text-slate-600 hover:text-sky-600 transition-colors"
                >
                  <Phone className="w-4 h-4 text-sky-500" />
                  +52 1 XX XXXX XXXX
                </a>
              </li>
              <li>
                <a
                  href="mailto:contacto@logistics.mx"
                  className="flex items-center gap-2.5 text-sm text-slate-600 hover:text-sky-600 transition-colors"
                >
                  <Mail className="w-4 h-4 text-sky-500" />
                  contacto@logistics.mx
                </a>
              </li>
            </ul>
          </div>

        </div>

        <div className="border-t border-white/40 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-slate-400">
            © {new Date().getFullYear()} Logistics. Todos los derechos reservados.
          </p>
          <p className="text-xs text-slate-400">
            Carta Porte conforme a disposiciones del SAT México
          </p>
        </div>
      </div>
    </footer>
  )
}
