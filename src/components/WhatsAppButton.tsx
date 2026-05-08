import { MessageCircle } from 'lucide-react'
import { WA_LINK } from '@/App'

export default function WhatsAppButton() {
  return (
    <a
      href={WA_LINK}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contactar por WhatsApp"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-[#25D366] hover:bg-[#1ebe5d] rounded-full flex items-center justify-center shadow-xl shadow-green-300/50 transition-all hover:scale-110 wa-pulse"
    >
      <MessageCircle className="w-7 h-7 text-white fill-white" />
    </a>
  )
}
