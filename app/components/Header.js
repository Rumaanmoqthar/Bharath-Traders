import Link from "next/link";
import { SHOP } from "@/lib/shop";
import { generalEnquiry } from "@/lib/whatsapp";
import { WhatsAppIcon, PhoneIcon, MapPinIcon, DocumentIcon } from "./Icons";
import { TermsButton, WhatsAppLink } from "./TermsProvider";

export default function Header() {
  return (
    <header
      id="site-header"
      className="sticky top-0 z-50 bg-mocha-950/90 backdrop-blur text-champagne-100 border-b border-champagne-400/15"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 sm:h-18 flex items-center justify-between gap-4">
        {/* Logo & business name */}
        <Link href="/" className="flex items-center gap-3 min-w-0">
          <span className="grid place-items-center w-10 h-10 shrink-0 rounded-full border border-champagne-400/70 font-display text-lg font-bold text-champagne-300">
            BT
          </span>
          <span className="min-w-0">
            <span className="block font-display text-xl sm:text-2xl font-semibold leading-none tracking-wide truncate">
              {SHOP.name}
            </span>
            <span className="block mt-1 text-[10px] sm:text-[11px] eyebrow !tracking-[0.22em] text-champagne-400/80 truncate">
              {SHOP.tagline}
            </span>
          </span>
        </Link>

        {/* Quick actions — always visible, labels collapse on small screens */}
        <nav aria-label="Contact" className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <Link
            href="/about"
            className="hidden lg:inline-flex items-center h-10 px-3 rounded-full text-sm text-champagne-200 hover:text-white hover:bg-white/5 transition-colors"
          >
            About Us
          </Link>
          <Link
            href="/founder"
            className="hidden lg:inline-flex items-center h-10 px-3 rounded-full text-sm text-champagne-200 hover:text-white hover:bg-white/5 transition-colors"
          >
            Meet the Founder
          </Link>
          <TermsButton className="hidden lg:inline-flex items-center gap-2 h-10 px-3 rounded-full text-sm text-champagne-200 hover:text-white hover:bg-white/5 transition-colors">
            <DocumentIcon className="w-4 h-4" />
            Terms
          </TermsButton>
          <a
            id="btn-directions"
            href={SHOP.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center gap-2 h-10 px-3 rounded-full text-sm text-champagne-200 hover:text-white hover:bg-white/5 transition-colors"
          >
            <MapPinIcon className="w-4 h-4" />
            Directions
          </a>
          <a
            id="btn-call"
            href={`tel:${SHOP.phone}`}
            aria-label={`Call ${SHOP.name} on ${SHOP.phoneDisplay}`}
            className="inline-flex items-center justify-center gap-2 h-10 w-10 sm:w-auto sm:px-4 rounded-full text-sm font-semibold border border-champagne-400/40 text-champagne-100 hover:border-champagne-300 hover:bg-white/5 transition-colors"
          >
            <PhoneIcon className="w-4 h-4" />
            <span className="hidden sm:inline">Call</span>
          </a>
          <WhatsAppLink
            id="btn-whatsapp"
            href={generalEnquiry()}
            aria-label="Chat with us on WhatsApp"
            className="inline-flex items-center justify-center gap-2 h-10 w-10 sm:w-auto sm:px-4 rounded-full text-sm font-semibold bg-ember-500 hover:bg-ember-600 text-white transition-colors active:scale-[0.97]"
          >
            <WhatsAppIcon className="w-5 h-5" />
            <span className="hidden sm:inline">WhatsApp</span>
          </WhatsAppLink>
        </nav>
      </div>
    </header>
  );
}
