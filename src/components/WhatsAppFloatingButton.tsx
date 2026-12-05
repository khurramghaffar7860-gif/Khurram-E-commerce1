import { MessageCircle, Phone } from 'lucide-react';
import { useSite } from '../context/SiteContext.tsx';

export function WhatsAppFloatingButton() {
  const { buildWhatsAppUrl, buildCallUrl, formatDisplayPhone } = useSite();
  const displayPhone = formatDisplayPhone();

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-2.5">
      <a
        href={buildCallUrl()}
        aria-label={`Call Khurram Mirza at ${displayPhone}`}
        className="inline-flex items-center gap-2.5 bg-navy-900 hover:bg-navy-800 text-white border border-navy-700 font-semibold text-sm px-4 py-3 rounded-xl shadow-lg transition-transform duration-150 hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
      >
        <Phone className="w-4 h-4 shrink-0 text-blue-300" aria-hidden="true" />
        <span className="hidden sm:inline whitespace-nowrap">Call {displayPhone}</span>
      </a>
      <a
        href={buildWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp with Khurram Mirza"
        className="inline-flex items-center gap-2.5 bg-[#25D366] hover:bg-[#1ebe5d] text-white font-semibold text-sm px-4 py-3 rounded-xl shadow-lg transition-transform duration-150 hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
      >
        <MessageCircle className="w-5 h-5 fill-current shrink-0" aria-hidden="true" />
        <span className="hidden sm:inline whitespace-nowrap">WhatsApp Us</span>
      </a>
    </div>
  );
}
