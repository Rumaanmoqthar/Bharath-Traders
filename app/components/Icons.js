// Shared inline SVG icons. Pass className to size/colour them.

export function WhatsAppIcon({ className = "w-5 h-5" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

export function PhoneIcon({ className = "w-5 h-5" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path fillRule="evenodd" clipRule="evenodd" d="M1.5 4.5a3 3 0 013-3h1.372c.86 0 1.61.586 1.819 1.42l1.105 4.423a1.875 1.875 0 01-.694 1.955l-1.293.97c-.135.101-.164.249-.126.352a11.285 11.285 0 006.697 6.697c.103.038.25.009.352-.126l.97-1.293a1.875 1.875 0 011.955-.694l4.423 1.105c.834.209 1.42.959 1.42 1.82V19.5a3 3 0 01-3 3h-2.25C8.552 22.5 1.5 15.448 1.5 6.75V4.5z" />
    </svg>
  );
}

export function MapPinIcon({ className = "w-5 h-5" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path fillRule="evenodd" clipRule="evenodd" d="M11.54 22.351l.07.04.028.016a.76.76 0 00.723 0l.028-.015.071-.041a16.975 16.975 0 001.144-.742 19.58 19.58 0 002.683-2.282c1.944-1.99 3.963-4.98 3.963-8.827a8.25 8.25 0 00-16.5 0c0 3.846 2.02 6.837 3.963 8.827a19.58 19.58 0 002.682 2.282 16.975 16.975 0 001.145.742zM12 13.5a3 3 0 100-6 3 3 0 000 6z" />
    </svg>
  );
}

function Outline({ className, children }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {children}
    </svg>
  );
}

export function TruckIcon({ className = "w-5 h-5" }) {
  return (
    <Outline className={className}>
      <path d="M3 6h11v10H3zM14 9h4l3 3v4h-7" />
      <circle cx="7" cy="17.5" r="1.75" />
      <circle cx="17.5" cy="17.5" r="1.75" />
    </Outline>
  );
}

export function GiftIcon({ className = "w-5 h-5" }) {
  return (
    <Outline className={className}>
      <path d="M4 11h16v9H4zM3 7h18v4H3zM12 7v13" />
      <path d="M12 7c-1.5-3-5-3-5-1s3 1 5 1c2 0 5 1 5-1s-3.5-2-5 1z" />
    </Outline>
  );
}

export function SearchIcon({ className = "w-5 h-5" }) {
  return (
    <Outline className={className}>
      <circle cx="11" cy="11" r="7" />
      <path d="M20 20l-3.5-3.5" />
    </Outline>
  );
}

export function CloseIcon({ className = "w-4 h-4" }) {
  return (
    <Outline className={className}>
      <path d="M6 6l12 12M18 6L6 18" />
    </Outline>
  );
}

export function ShieldCheckIcon({ className = "w-5 h-5" }) {
  return (
    <Outline className={className}>
      <path d="M12 3l8 3v6c0 4.5-3.4 8.2-8 9-4.6-.8-8-4.5-8-9V6z" />
      <path d="M8.5 12l2.5 2.5 4.5-5" />
    </Outline>
  );
}

export function TagIcon({ className = "w-5 h-5" }) {
  return (
    <Outline className={className}>
      <path d="M3 12V3h9l9 9-9 9z" />
      <circle cx="7.5" cy="7.5" r="1.25" />
    </Outline>
  );
}

export function ClockIcon({ className = "w-5 h-5" }) {
  return (
    <Outline className={className}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </Outline>
  );
}

// One icon per catalogue category, used in the sidebar and as image fallbacks.
const CATEGORY_PATHS = {
  "Cement & Building Chemicals": (
    <>
      <path d="M6 4h12l1 16H5z" />
      <path d="M8 9h8M8 13h8" />
    </>
  ),
  "Steel & Structural": (
    <>
      <path d="M3 8h18M3 12h18M3 16h18" />
      <path d="M6 6v4M10 6v4M14 6v4M18 6v4M8 14v4M12 14v4M16 14v4" />
    </>
  ),
  "Wire & Mesh": (
    <>
      <path d="M4 4l16 16M4 12l8 8M12 4l8 8M4 20L20 4M4 12l8-8M12 20l8-8" />
    </>
  ),
  "Roofing": (
    <>
      <path d="M3 11l9-7 9 7" />
      <path d="M5 10v10h14V10" />
      <path d="M9 20v-6h6v6" />
    </>
  ),
  "Pipes & Fittings": (
    <>
      <path d="M3 9h8a4 4 0 014 4v8" />
      <path d="M3 15h5a1 1 0 011 1v5" />
      <path d="M3 7v10M13 21h4" />
    </>
  ),
  "Water Tanks": (
    <>
      <ellipse cx="12" cy="6" rx="7" ry="2.5" />
      <path d="M5 6v12c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5V6" />
      <path d="M5 12c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5" />
    </>
  ),
  "Bathroom & Sanitary": (
    <>
      <path d="M4 8h9a3 3 0 013 3v1" />
      <path d="M8 8V5h3v3M16 12h3v3h-3" />
      <path d="M17.5 18v.01M15.5 20v.01M19.5 20v.01" />
    </>
  ),
  "Door & Window Hardware": (
    <>
      <rect x="5" y="11" width="14" height="10" rx="2" />
      <path d="M8 11V7a4 4 0 018 0v4" />
      <path d="M12 15v2" />
    </>
  ),
  "Fasteners": (
    <>
      <path d="M8 3h8l-1 3H9z" />
      <path d="M12 6v15M9 9l6 2M9 13l6 2M9 17l6 2" />
    </>
  ),
  "Tools": (
    <>
      <path d="M14.5 6.5a4 4 0 005 5L13 18l-3-3 6.5-6.5z" />
      <path d="M10 15l-5 5-1-1 5-5" />
    </>
  ),
  "Welding": (
    <>
      <path d="M4 20l9-9" />
      <path d="M13 11l3-3 3 3-3 3z" />
      <path d="M18 3v2M21 6h-2M17 4.5l1.5-1.5" />
    </>
  ),
  "Paints, Adhesives & Sealants": (
    <>
      <rect x="4" y="4" width="14" height="6" rx="1.5" />
      <path d="M18 7h2v5h-8v3" />
      <path d="M11 15h2v6h-2z" />
    </>
  ),
  "General Items": (
    <>
      <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z" />
      <path d="M4 7.5l8 4.5 8-4.5M12 12v9" />
    </>
  ),
};

export function CategoryIcon({ category, className = "w-5 h-5" }) {
  return <Outline className={className}>{CATEGORY_PATHS[category] ?? CATEGORY_PATHS["General Items"]}</Outline>;
}

export function DocumentIcon({ className = "w-5 h-5" }) {
  return (
    <Outline className={className}>
      <path d="M7 3h7l5 5v13H7z" />
      <path d="M14 3v5h5M10 13h6M10 17h6" />
    </Outline>
  );
}

export function ArrowRightIcon({ className = "w-4 h-4" }) {
  return (
    <Outline className={className}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </Outline>
  );
}
