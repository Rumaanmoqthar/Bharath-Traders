import Link from "next/link";
import { SHOP } from "@/lib/shop";
import { generalEnquiry } from "@/lib/whatsapp";
import { WhatsAppIcon, PhoneIcon, MapPinIcon } from "./Icons";

export default function Header() {
  return (
    <header
      id="site-header"
      className="sticky top-0 z-50 bg-slate-900/95 backdrop-blur supports-[backdrop-filter]:bg-slate-900/85 text-white border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 sm:h-18 flex items-center justify-between gap-4">
        {/* Logo & business name */}
        <Link href="/" className="flex items-center gap-3 min-w-0">
          <span className="grid place-items-center w-10 h-10 shrink-0 rounded-lg bg-blue-600 text-white font-black text-lg tracking-tighter">
            BT
          </span>
          <span className="min-w-0">
            <span className="block text-base sm:text-lg font-extrabold tracking-tight leading-tight truncate">
              {SHOP.name}
            </span>
            <span className="block text-[11px] sm:text-xs text-slate-400 tracking-wide truncate">
              {SHOP.tagline}
            </span>
          </span>
        </Link>

        {/* Quick actions — always visible, labels collapse on small screens */}
        <nav aria-label="Contact" className="flex items-center gap-2 shrink-0">
          <a
            id="btn-directions"
            href={SHOP.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center gap-2 h-10 px-4 rounded-lg text-sm font-semibold text-slate-200 hover:text-white hover:bg-white/10 transition-colors"
          >
            <MapPinIcon className="w-4 h-4" />
            Directions
          </a>
          <a
            id="btn-call"
            href={`tel:${SHOP.phone}`}
            aria-label={`Call ${SHOP.name}`}
            className="inline-flex items-center justify-center gap-2 h-10 w-10 sm:w-auto sm:px-4 rounded-lg text-sm font-semibold border border-white/20 hover:border-white/40 hover:bg-white/10 transition-colors"
          >
            <PhoneIcon className="w-4 h-4" />
            <span className="hidden sm:inline">Call Now</span>
          </a>
          <a
            id="btn-whatsapp"
            href={generalEnquiry()}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with us on WhatsApp"
            className="inline-flex items-center justify-center gap-2 h-10 w-10 sm:w-auto sm:px-4 rounded-lg text-sm font-semibold bg-[#25D366] hover:bg-[#1ebe5d] text-white shadow-sm shadow-green-900/30 transition-colors active:scale-[0.97]"
          >
            <WhatsAppIcon className="w-5 h-5" />
            <span className="hidden sm:inline">WhatsApp Us</span>
          </a>
        </nav>
      </div>
    </header>
  );
}
