import Link from "next/link";
import { ABOUT } from "@/lib/about";
import { SHOP } from "@/lib/shop";
import { generalEnquiry } from "@/lib/whatsapp";
import { WhatsAppIcon, ArrowRightIcon, MapPinIcon, ClockIcon, PhoneIcon } from "../components/Icons";
import { TermsButton, WhatsAppLink } from "../components/TermsProvider";

export const metadata = {
  title: "About Us — Bharath Traders, Konanur",
  description:
    "Bharath Traders, Konanur: authorised dealer for cement, steel and hardware since 2011, serving homes, contractors and shops across Hassan, Mysuru and Kodagu.",
};

export default function AboutPage() {
  return (
    <>
      {/* Who we are */}
      <section className="relative isolate overflow-hidden bg-sunbeam text-champagne-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
          <p className="eyebrow text-champagne-400">About us</p>
          <span aria-hidden="true" className="mt-4 block h-px w-10 bg-champagne-400/70" />
          <h1 className="mt-6 font-display font-semibold leading-[0.95] tracking-tight text-5xl sm:text-6xl">
            <span className="bg-gradient-to-r from-champagne-200 via-champagne-300 to-ember-400 bg-clip-text text-transparent">
              {SHOP.name}
            </span>
          </h1>
          <p className="mt-6 text-base sm:text-lg leading-relaxed text-champagne-200/85">{ABOUT.intro}</p>
          <Link
            href="/founder"
            className="group mt-6 inline-flex items-center gap-2 text-sm font-semibold text-champagne-300 hover:text-champagne-100"
          >
            Meet the Founder
            <ArrowRightIcon className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </section>

      {/* Why us */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
        <p className="eyebrow text-ember-600">Why Bharath Traders</p>
        <h2 className="mt-2 font-display text-4xl sm:text-5xl font-semibold tracking-tight">What sets us apart</h2>
        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {ABOUT.whyUs.map(({ title, text }) => (
            <div key={title}>
              <span aria-hidden="true" className="block h-px w-10 bg-ember-500" />
              <p className="mt-4 font-display text-2xl font-semibold">{title}</p>
              <p className="mt-1 text-sm text-mocha-600">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Who we serve */}
      <section className="bg-mocha-900 text-champagne-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 sm:py-16 grid gap-8 lg:grid-cols-[1fr_2fr] items-start">
          <div>
            <p className="eyebrow text-champagne-400">Who we serve</p>
            <h2 className="mt-2 font-display text-4xl font-semibold tracking-tight">Retail &amp; wholesale</h2>
            <p className="mt-3 text-sm text-champagne-200/70">From a single bag to a full site order.</p>
          </div>
          <ul className="flex flex-wrap gap-2.5">
            {ABOUT.customers.map((c) => (
              <li key={c} className="rounded-full border border-champagne-400/40 px-4 py-2 text-sm text-champagne-100">
                {c}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Delivery area */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
        <p className="eyebrow text-ember-600">Delivery</p>
        <h2 className="mt-2 font-display text-4xl sm:text-5xl font-semibold tracking-tight">Where we deliver</h2>
        <p className="mt-4 max-w-2xl text-mocha-600">
          Delivery is available when your order meets our delivery terms. Charges, if any, are confirmed with you on
          call or WhatsApp before dispatch.{" "}
          <TermsButton className="font-semibold text-ember-600 underline underline-offset-4 hover:text-ember-700">
            Read the delivery terms
          </TermsButton>
        </p>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {ABOUT.deliveryAreas.map(({ district, places }) => (
            <div key={district} className="rounded-2xl bg-white border border-champagne-200 p-6">
              <p className="eyebrow text-mocha-500">{district} district</p>
              <p className="mt-3 text-sm leading-relaxed text-mocha-800">{places.join(" · ")}</p>
            </div>
          ))}
        </div>
        <p className="mt-4 text-sm text-mocha-500">Your village not listed? Ask us, we may still be able to deliver.</p>
      </section>

      {/* Visit us */}
      <section className="bg-champagne-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 sm:py-20 grid gap-10 lg:grid-cols-2 items-start">
          <div>
            <p className="eyebrow text-ember-600">Visit us</p>
            <h2 className="mt-2 font-display text-4xl sm:text-5xl font-semibold tracking-tight">Our shop in Konanur</h2>
            <ul className="mt-8 space-y-4 text-mocha-800">
              <li className="flex gap-3">
                <MapPinIcon className="w-5 h-5 mt-0.5 shrink-0 text-ember-600" />
                <span>
                  {SHOP.address}
                  <span className="block text-sm text-mocha-500">{ABOUT.landmark}</span>
                </span>
              </li>
              <li className="flex gap-3">
                <ClockIcon className="w-5 h-5 mt-0.5 shrink-0 text-ember-600" />
                <span>
                  {SHOP.hours}
                  <span className="block text-sm text-mocha-500">Open through lunch</span>
                </span>
              </li>
              <li className="flex gap-3">
                <PhoneIcon className="w-5 h-5 mt-0.5 shrink-0 text-ember-600" />
                <span>We speak {ABOUT.languages}</span>
              </li>
            </ul>
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <a
                href={SHOP.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-full border border-mocha-900 text-sm font-semibold text-mocha-900 hover:bg-mocha-900 hover:text-champagne-100 transition-colors"
              >
                <MapPinIcon className="w-4 h-4" />
                Get directions
              </a>
              <WhatsAppLink
                href={generalEnquiry()}
                className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-full bg-ember-500 text-white text-sm font-semibold hover:bg-ember-600 transition-colors"
              >
                <WhatsAppIcon className="w-5 h-5" />
                Chat on WhatsApp
              </WhatsAppLink>
            </div>
          </div>
          <div className="overflow-hidden rounded-2xl border border-champagne-300 bg-champagne-200 aspect-[4/3]">
            <iframe
              title={`Map showing ${SHOP.name}, Konanur`}
              src={ABOUT.mapEmbed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full w-full border-0"
            />
          </div>
        </div>
      </section>
    </>
  );
}
