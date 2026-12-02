"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { TERMS } from "@/lib/terms";
import { SHOP } from "@/lib/shop";
import { WhatsAppIcon, CloseIcon } from "./Icons";

// Terms are numbered continuously across groups so staff can say "see term 12".
let counter = 0;
const NUMBERED = TERMS.map((group) => ({
  ...group,
  items: group.items.map((text) => ({ n: ++counter, text })),
}));

const AGREED_KEY = "bt-terms-agreed";

function readAgreed() {
  try {
    return sessionStorage.getItem(AGREED_KEY) === "1";
  } catch {
    return false;
  }
}

function saveAgreed() {
  try {
    sessionStorage.setItem(AGREED_KEY, "1");
  } catch {
    // Storage blocked: the visitor will simply be asked again next time.
  }
}

const TermsContext = createContext(null);

export function useTerms() {
  const ctx = useContext(TermsContext);
  if (!ctx) throw new Error("useTerms must be used inside <TermsProvider>");
  return ctx;
}

export default function TermsProvider({ children }) {
  const termsRef = useRef(null);
  const gateRef = useRef(null);
  const [pendingHref, setPendingHref] = useState(null);
  const [checked, setChecked] = useState(false);

  const openTerms = useCallback(() => termsRef.current?.showModal(), []);

  // Called by every WhatsApp link. Returns true if the link may open directly.
  const requestWhatsApp = useCallback((href) => {
    if (readAgreed()) return true;
    setPendingHref(href);
    setChecked(false);
    gateRef.current?.showModal();
    return false;
  }, []);

  // Close dialogs when clicking the backdrop.
  useEffect(() => {
    const dialogs = [termsRef.current, gateRef.current];
    const onClick = (e) => {
      if (e.target === e.currentTarget) e.currentTarget.close();
    };
    dialogs.forEach((d) => d?.addEventListener("click", onClick));
    return () => dialogs.forEach((d) => d?.removeEventListener("click", onClick));
  }, []);

  function continueToWhatsApp(e) {
    if (!checked) {
      e.preventDefault();
      return;
    }
    saveAgreed();
    gateRef.current?.close();
  }

  return (
    <TermsContext.Provider value={{ openTerms, requestWhatsApp }}>
      {children}

      {/* Full terms */}
      <dialog
        ref={termsRef}
        aria-labelledby="terms-title"
        className="m-auto w-[calc(100%-2rem)] max-w-3xl max-h-[85vh] rounded-2xl bg-champagne-50 text-mocha-900 p-0 shadow-2xl"
      >
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 bg-mocha-900 text-champagne-100 px-5 sm:px-7 py-5">
          <div>
            <p className="eyebrow text-champagne-400">{SHOP.name}</p>
            <h2 id="terms-title" className="mt-1 font-display text-2xl sm:text-3xl font-semibold">
              Terms &amp; Conditions
            </h2>
            <p className="mt-1 text-xs text-champagne-300/80">
              Delivery, payment, booking, returns and prices. Booking an order means you agree to these terms.
            </p>
          </div>
          <form method="dialog">
            <button aria-label="Close terms" className="p-2 -m-2 rounded-md text-champagne-200 hover:text-white hover:bg-white/10">
              <CloseIcon className="w-5 h-5" />
            </button>
          </form>
        </div>

        <div className="px-5 sm:px-7 py-6 space-y-6">
          {NUMBERED.map((group) => (
            <section key={group.id} aria-labelledby={`terms-${group.id}`}>
              <h3 id={`terms-${group.id}`} className="eyebrow text-ember-600">{group.title}</h3>
              <ol className="mt-3 space-y-3">
                {group.items.map(({ n, text }) => (
                  <li key={n} className="flex gap-3">
                    <span className="grid place-items-center w-6 h-6 shrink-0 rounded-full border border-champagne-400 text-[11px] font-bold text-mocha-700">
                      {n}
                    </span>
                    <p className="text-sm leading-relaxed text-mocha-700">{text}</p>
                  </li>
                ))}
              </ol>
            </section>
          ))}
        </div>

        <form method="dialog" className="sticky bottom-0 border-t border-champagne-200 bg-champagne-50 px-5 sm:px-7 py-4 flex justify-end">
          <button className="h-10 px-5 rounded-full bg-mocha-900 text-champagne-100 text-sm font-semibold hover:bg-mocha-800">
            Close
          </button>
        </form>
      </dialog>

      {/* Agreement check before opening WhatsApp */}
      <dialog
        ref={gateRef}
        aria-labelledby="gate-title"
        className="m-auto w-[calc(100%-2rem)] max-w-md rounded-2xl bg-champagne-50 text-mocha-900 p-0 shadow-2xl"
      >
        <div className="p-6">
          <div className="flex items-start justify-between gap-4">
            <span className="grid place-items-center w-11 h-11 rounded-full bg-ember-500 text-white">
              <WhatsAppIcon className="w-5 h-5" />
            </span>
            <form method="dialog">
              <button aria-label="Cancel" className="p-2 -m-2 rounded-md text-mocha-500 hover:text-mocha-900 hover:bg-champagne-100">
                <CloseIcon className="w-5 h-5" />
              </button>
            </form>
          </div>
          <h2 id="gate-title" className="mt-4 font-display text-2xl font-semibold">Before you continue</h2>
          <p className="mt-2 text-sm text-mocha-600 leading-relaxed">
            Orders are booked with a <strong>minimum 20% advance</strong>, the balance is paid <strong>before unloading</strong>,
            and damage must be reported <strong>before the delivery vehicle leaves</strong>.
          </p>
          <button
            type="button"
            onClick={openTerms}
            className="mt-3 text-sm font-semibold text-ember-600 underline underline-offset-4 hover:text-ember-700"
          >
            Read the full Terms &amp; Conditions
          </button>

          <label className="mt-5 flex items-start gap-3 rounded-xl border border-champagne-300 bg-white p-4 cursor-pointer">
            <input
              type="checkbox"
              checked={checked}
              onChange={(e) => setChecked(e.target.checked)}
              className="mt-0.5 h-5 w-5 shrink-0 accent-ember-500"
            />
            <span className="text-sm text-mocha-800">
              I have read and agree to the Terms &amp; Conditions of {SHOP.name}.
            </span>
          </label>

          <a
            href={pendingHref ?? "#"}
            target="_blank"
            rel="noopener noreferrer"
            onClick={continueToWhatsApp}
            aria-disabled={!checked}
            className={`mt-5 flex items-center justify-center gap-2 h-12 rounded-full text-sm font-bold transition-colors ${
              checked
                ? "bg-ember-500 text-white hover:bg-ember-600"
                : "bg-champagne-200 text-mocha-500 cursor-not-allowed"
            }`}
          >
            <WhatsAppIcon className="w-4 h-4" />
            Continue to WhatsApp
          </a>
        </div>
      </dialog>
    </TermsContext.Provider>
  );
}

export function TermsButton({ className = "", children = "Terms & Conditions" }) {
  const { openTerms } = useTerms();
  return (
    <button type="button" onClick={openTerms} className={className}>
      {children}
    </button>
  );
}

export function WhatsAppLink({ href, onClick, children, ...props }) {
  const { requestWhatsApp } = useTerms();
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={(e) => {
        onClick?.(e);
        if (!requestWhatsApp(href)) e.preventDefault();
      }}
      {...props}
    >
      {children}
    </a>
  );
}
