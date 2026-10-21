import { TERMS } from "@/lib/terms";
import { generalEnquiry } from "@/lib/whatsapp";
import { TruckIcon, WhatsAppIcon } from "./Icons";

// Number the terms continuously across groups so customers can refer to "term 7".
let counter = 0;
const NUMBERED = TERMS.map((group) => ({
  ...group,
  items: group.items.map((text) => ({ n: ++counter, text })),
}));

const HIGHLIGHTS = [
  { label: "Advance to book", value: "20% minimum" },
  { label: "Balance paid", value: "Before unloading" },
  { label: "Report damage", value: "Before vehicle leaves" },
  { label: "Booked price holds", value: "2 days" },
];

export default function Terms() {
  return (
    <section id="terms" aria-labelledby="terms-heading" className="bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <span className="grid place-items-center w-11 h-11 rounded-lg bg-blue-600 text-white">
              <TruckIcon className="w-6 h-6" />
            </span>
            <h2 id="terms-heading" className="mt-4 text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
              Delivery, payment &amp; booking terms
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Please read these terms before placing an order. Booking an order means you agree to them.
            </p>
          </div>
          <a
            href={generalEnquiry()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-lg bg-[#25D366] text-white text-sm font-bold hover:bg-[#1ebe5d] shrink-0"
          >
            <WhatsAppIcon className="w-4 h-4" />
            Ask us about your order
          </a>
        </div>

        {/* Key points at a glance */}
        <dl className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-3">
          {HIGHLIGHTS.map(({ label, value }) => (
            <div key={label} className="rounded-xl bg-slate-900 text-white px-4 py-3">
              <dt className="text-xs text-slate-400">{label}</dt>
              <dd className="mt-0.5 font-bold">{value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {NUMBERED.map((group) => (
            <div key={group.id} id={`terms-${group.id}`} className="rounded-xl bg-white border border-slate-200 p-5">
              <h3 className="font-bold text-slate-900">{group.title}</h3>
              <ol className="mt-3 space-y-3">
                {group.items.map(({ n, text }) => (
                  <li key={n} className="flex gap-3">
                    <span className="grid place-items-center w-6 h-6 shrink-0 rounded-full bg-blue-600 text-white text-xs font-bold">
                      {n}
                    </span>
                    <p className="text-sm text-slate-700 leading-relaxed">{text}</p>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
