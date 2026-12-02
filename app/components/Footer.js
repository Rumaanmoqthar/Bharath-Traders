import Link from "next/link";
import { SHOP } from "@/lib/shop";
import { generalEnquiry } from "@/lib/whatsapp";
import { WhatsAppIcon, PhoneIcon, MapPinIcon, ClockIcon, DocumentIcon, ArrowRightIcon } from "./Icons";
import { TermsButton, WhatsAppLink } from "./TermsProvider";

export default function Footer() {
  return (
    <footer className="bg-mocha-950 text-champagne-200/80">
      <div aria-hidden="true" className="h-px bg-gradient-to-r from-transparent via-champagne-400/60 to-transparent" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
        <div>
          <p className="font-display text-3xl font-semibold text-champagne-100">{SHOP.name}</p>
          <p className="mt-1 eyebrow text-champagne-400/80">Since 2011</p>
          <p className="mt-5 text-xs leading-relaxed text-champagne-200/60">
            Starting prices are indicative and change daily. Send us a quotation request for the exact price.
          </p>
        </div>

        <ul className="space-y-4 text-sm">
          <li className="flex gap-3">
            <MapPinIcon className="w-4 h-4 mt-0.5 shrink-0 text-champagne-400" />
            <a href={SHOP.mapsUrl} target="_blank" rel="noopener noreferrer" className="hover:text-champagne-100">
              {SHOP.address}
            </a>
          </li>
          <li className="flex items-center gap-3">
            <ClockIcon className="w-4 h-4 shrink-0 text-champagne-400" />
            {SHOP.hours}
          </li>
          <li>
            <a href={`tel:${SHOP.phone}`} className="flex items-center gap-3 hover:text-champagne-100">
              <PhoneIcon className="w-4 h-4 shrink-0 text-champagne-400" />
              {SHOP.phoneDisplay}
            </a>
          </li>
          <li>
            <Link href="/about" className="flex items-center gap-3 hover:text-champagne-100">
              <ArrowRightIcon className="w-4 h-4 shrink-0 text-champagne-400" />
              About Us
            </Link>
          </li>
          <li>
            <Link href="/founder" className="flex items-center gap-3 hover:text-champagne-100">
              <ArrowRightIcon className="w-4 h-4 shrink-0 text-champagne-400" />
              Meet the Founder
            </Link>
          </li>
          <li>
            <TermsButton className="flex items-center gap-3 hover:text-champagne-100">
              <DocumentIcon className="w-4 h-4 shrink-0 text-champagne-400" />
              Terms &amp; Conditions
            </TermsButton>
          </li>
        </ul>

        <div className="sm:col-span-2 lg:col-span-1 lg:justify-self-end">
          <p className="eyebrow text-champagne-400/80">Get a quotation</p>
          <WhatsAppLink
            href={generalEnquiry()}
            className="mt-3 inline-flex items-center gap-2 h-12 px-6 rounded-full bg-ember-500 text-white font-semibold hover:bg-ember-600"
          >
            <WhatsAppIcon className="w-5 h-5" />
            Chat on WhatsApp
          </WhatsAppLink>
        </div>
      </div>
      <div className="border-t border-champagne-400/10">
        <p className="max-w-7xl mx-auto px-4 sm:px-6 py-5 text-xs text-champagne-200/50">
          © {new Date().getFullYear()} {SHOP.name}, Konanur. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
