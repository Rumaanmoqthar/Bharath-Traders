import Link from "next/link";
import { SHOP } from "@/lib/shop";
import { generalEnquiry } from "@/lib/whatsapp";
import { WhatsAppIcon, ArrowRightIcon } from "./Icons";
import { WhatsAppLink } from "./TermsProvider";

const FACTS = [
  { k: "01", label: "Since 2011", text: "Konanur's trusted name for building materials" },
  { k: "02", label: "Authorised dealer", text: "Genuine cement, steel and hardware from leading brands" },
  { k: "03", label: "Delivery available", text: "Across Hassan, Mysuru and Kodagu, on orders that meet our delivery terms" },
];

export default function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden bg-sunbeam text-champagne-100">
      {/* Soft diagonal light rays */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 opacity-30 [background:repeating-linear-gradient(115deg,transparent_0_60px,rgb(234_219_194/0.06)_60px_62px)]"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 sm:py-20 lg:py-24 grid lg:grid-cols-[1.4fr_1fr] gap-12 lg:gap-20 items-center">
        <div>
          <p className="eyebrow text-champagne-400 leading-6">
            Cement · Steel · Hardware
            <span className="block">Konanur, Karnataka</span>
          </p>
          <span aria-hidden="true" className="mt-4 block h-px w-10 bg-champagne-400/70" />

          <h1 className="mt-6 font-display font-semibold leading-[0.95] tracking-tight text-5xl sm:text-6xl lg:text-7xl">
            <span className="bg-gradient-to-r from-champagne-200 via-champagne-300 to-ember-400 bg-clip-text text-transparent">
              Built on trust,
            </span>
            <span className="block text-champagne-100">since 2011.</span>
          </h1>

          <p className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-champagne-200/85">
            What began in 2008 as a small stock of TMT bars and cement bags is today an authorised
            dealership for leading brands, serving homes, contractors and businesses across the region.
          </p>
          <Link
            href="/founder"
            className="group mt-4 inline-flex items-center gap-2 text-sm font-semibold text-champagne-300 hover:text-champagne-100"
          >
            Meet the Founder
            <ArrowRightIcon className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>

          <div className="mt-9 flex flex-col sm:flex-row gap-3">
            <a
              href="#product-catalog"
              className="group inline-flex items-center justify-center gap-3 h-12 px-7 rounded-full border border-champagne-400/70 text-sm eyebrow !tracking-[0.2em] text-champagne-100 hover:bg-champagne-100/10 transition-colors"
            >
              Explore products
              <ArrowRightIcon className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </a>
            <WhatsAppLink
              href={generalEnquiry()}
              className="inline-flex items-center justify-center gap-2 h-12 px-7 rounded-full bg-ember-500 text-white text-sm font-semibold hover:bg-ember-600 transition-colors"
            >
              <WhatsAppIcon className="w-5 h-5" />
              Get a quotation
            </WhatsAppLink>
          </div>
        </div>

        {/* Right column: three quiet facts, like an index */}
        <ol className="border-l border-champagne-400/25 pl-6 sm:pl-8 space-y-8">
          {FACTS.map(({ k, label, text }) => (
            <li key={k}>
              <p className="text-xs font-semibold text-champagne-400/70 tabular-nums">{k}</p>
              <p className="mt-1 font-display text-2xl font-semibold text-champagne-100">{label}</p>
              <p className="mt-1 text-sm text-champagne-200/70">{text}</p>
            </li>
          ))}
          <li className="pt-2">
            <p className="eyebrow text-champagne-400/80">Open</p>
            <p className="mt-1 text-sm text-champagne-200/80">{SHOP.hours}</p>
          </li>
        </ol>
      </div>
    </section>
  );
}
