import Image from "next/image";
import Link from "next/link";
import { FOUNDER, ACHIEVEMENTS } from "@/lib/founder";
import { generalEnquiry } from "@/lib/whatsapp";
import { WhatsAppIcon, ArrowRightIcon } from "../components/Icons";
import { WhatsAppLink } from "../components/TermsProvider";

export const metadata = {
  title: `${FOUNDER.name} — Founder, Bharath Traders`,
  description: `The story of ${FOUNDER.name}, who built Bharath Traders in Konanur from a small stock of TMT bars in 2008 into an authorised dealership for leading brands.`,
};

export default function FounderPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-sunbeam text-champagne-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 sm:py-20 grid md:grid-cols-[1.4fr_1fr] gap-10 items-center">
          <div>
            <p className="eyebrow text-champagne-400">Our founder</p>
            <span aria-hidden="true" className="mt-4 block h-px w-10 bg-champagne-400/70" />
            <h1 className="mt-6 font-display font-semibold leading-[0.95] tracking-tight text-5xl sm:text-6xl lg:text-7xl">
              <span className="bg-gradient-to-r from-champagne-200 via-champagne-300 to-ember-400 bg-clip-text text-transparent">
                {FOUNDER.name}
              </span>
            </h1>
            <p className="mt-3 eyebrow text-champagne-300/80">{FOUNDER.role}</p>
            <p className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-champagne-200/85">{FOUNDER.intro}</p>
          </div>

          {/* Portrait, or a monogram until a photo is added */}
          <div className="relative mx-auto w-56 sm:w-72 aspect-[4/5] rounded-[2rem] border border-champagne-400/40 overflow-hidden grid place-items-center bg-mocha-900/40">
            {FOUNDER.portrait ? (
              <Image src={FOUNDER.portrait} alt={FOUNDER.name} fill sizes="288px" className="object-cover" preload />
            ) : (
              <span aria-hidden="true" className="font-display text-7xl font-semibold text-champagne-400/70">IM</span>
            )}
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
        <p className="eyebrow text-ember-600">The story</p>
        <h2 className="mt-2 font-display text-4xl sm:text-5xl font-semibold tracking-tight">Built on hard work</h2>
        <div className="mt-8 space-y-5 text-base sm:text-lg leading-relaxed text-mocha-700">
          {FOUNDER.story.map((para) => (
            <p key={para.slice(0, 24)}>{para}</p>
          ))}
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-mocha-900 text-champagne-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
          <p className="eyebrow text-champagne-400">The journey</p>
          <h2 className="mt-2 font-display text-4xl sm:text-5xl font-semibold tracking-tight">From 2008 to today</h2>
          <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
            {FOUNDER.timeline.map(({ year, title, text }) => (
              <li key={year} className="border-t border-champagne-400/30 pt-5">
                <p className="font-display text-3xl font-semibold text-champagne-300">{year}</p>
                <p className="mt-2 font-semibold">{title}</p>
                <p className="mt-1 text-sm text-champagne-200/70">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Achievements */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
        <p className="eyebrow text-ember-600">Achievements</p>
        <h2 className="mt-2 font-display text-4xl sm:text-5xl font-semibold tracking-tight">Awards &amp; recognition</h2>
        <p className="mt-4 max-w-2xl text-mocha-600">
          Recognised by leading brands for best seller, highest sales, and top dealer at the district and state level.
        </p>

        {ACHIEVEMENTS.length > 0 ? (
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {ACHIEVEMENTS.map((a) => (
              <li key={a.id} className="rounded-2xl bg-white border border-champagne-200 overflow-hidden">
                <div className="relative aspect-[4/3] bg-champagne-100">
                  {a.image && (
                    <Image src={a.image} alt={`${a.title}, ${a.brand} ${a.year}`} fill sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                  )}
                </div>
                <div className="p-5">
                  <p className="eyebrow text-ember-600">{[a.brand, a.year].filter(Boolean).join(" · ")}</p>
                  <p className="mt-2 font-display text-2xl font-semibold">{a.title}</p>
                  {a.level && <p className="mt-1 text-sm text-mocha-600">{a.level} level</p>}
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-10 rounded-2xl border border-dashed border-champagne-400 bg-white px-6 py-10 text-center text-mocha-600">
            Photos of the awards, trophies and certificates are coming soon.
          </p>
        )}
      </section>

      {/* Values */}
      <section className="bg-champagne-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 sm:py-16 grid gap-8 md:grid-cols-3">
          {FOUNDER.values.map(({ title, text }) => (
            <div key={title}>
              <span aria-hidden="true" className="block h-px w-10 bg-ember-500" />
              <p className="mt-4 font-display text-2xl font-semibold">{title}</p>
              <p className="mt-1 text-sm text-mocha-600">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Call to action */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14 sm:py-20 text-center">
        <h2 className="font-display text-4xl font-semibold tracking-tight">Build with Bharath Traders</h2>
        <p className="mt-3 text-mocha-600">Genuine materials, fair prices and delivery to your site.</p>
        <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/#product-catalog"
            className="group inline-flex items-center justify-center gap-3 h-12 px-7 rounded-full border border-mocha-900 text-sm eyebrow !tracking-[0.2em] text-mocha-900 hover:bg-mocha-900 hover:text-champagne-100 transition-colors"
          >
            Explore products
            <ArrowRightIcon className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
          <WhatsAppLink
            href={generalEnquiry()}
            className="inline-flex items-center justify-center gap-2 h-12 px-7 rounded-full bg-ember-500 text-white text-sm font-semibold hover:bg-ember-600 transition-colors"
          >
            <WhatsAppIcon className="w-5 h-5" />
            Get a quotation
          </WhatsAppLink>
        </div>
      </section>
    </>
  );
}
