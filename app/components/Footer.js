import { SHOP } from "@/lib/shop";
import { generalEnquiry } from "@/lib/whatsapp";
import { WhatsAppIcon, PhoneIcon, MapPinIcon, ClockIcon } from "./Icons";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        <div>
          <p className="text-lg font-extrabold text-white">{SHOP.name}</p>
          <p className="mt-1 text-sm text-slate-400">{SHOP.tagline}</p>
          <p className="mt-4 text-xs text-slate-500">
            Starting prices are indicative and change daily. Send us a quotation request for the exact price.
          </p>
        </div>
        <ul className="space-y-3 text-sm">
          <li className="flex items-center gap-3">
            <ClockIcon className="w-4 h-4 text-blue-400" />
            {SHOP.hours}
          </li>
          <li>
            <a href={`tel:${SHOP.phone}`} className="flex items-center gap-3 hover:text-white">
              <PhoneIcon className="w-4 h-4 text-blue-400" />
              {SHOP.phone}
            </a>
          </li>
          <li>
            <a href={SHOP.mapsUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-white">
              <MapPinIcon className="w-4 h-4 text-blue-400" />
              Get directions
            </a>
          </li>
        </ul>
        <div className="sm:col-span-2 lg:col-span-1 lg:justify-self-end">
          <a
            href={generalEnquiry()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 h-11 px-5 rounded-lg bg-[#25D366] text-white font-bold hover:bg-[#1ebe5d]"
          >
            <WhatsAppIcon className="w-5 h-5" />
            Chat on WhatsApp
          </a>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="max-w-7xl mx-auto px-4 sm:px-6 py-4 text-xs text-slate-500">
          © {new Date().getFullYear()} {SHOP.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
