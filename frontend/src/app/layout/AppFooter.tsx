import { Link } from "react-router-dom";

type FooterLink = { label: string; to: string };
type FooterColumn = { title: string; links: FooterLink[] };

const COLS: FooterColumn[] = [
  {
    title: "Systems",
    links: [
      { label: "Gaming PCs", to: "/gaming" },
      { label: "Workstations", to: "/professional" },
      { label: "PCs of the month", to: "/ready" }
    ]
  },
  {
    title: "About",
    links: [
      { label: "FAQ", to: "/faq" },
      { label: "About Us", to: "/about" },
      { label: "Warranty, Return & Refunds", to: "/returns" }
    ]
  },
  {
    title: "Support",
    links: [
      { label: "Financing", to: "/financing" },
      { label: "Track Order", to: "/track" },
      { label: "Contact Us", to: "/contact" },
      { label: "Terms of service", to: "/tos" },
      { label: "Privacy", to: "/privacy" }
    ]
  }
];

export function AppFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative mt-32 border-t border-white/5 bg-linear-to-b from-black/40 to-black/60">
      <div className="pointer-events-none absolute inset-0 opacity-40">
        <div className="bg-pcievo-nebula absolute inset-0" />
        <div className="bg-pcievo-bokeh absolute inset-0" />
      </div>

      <div className="app-container relative py-12 lg:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
          <div className="space-y-5 sm:col-span-2 lg:col-span-1">
            <Link to="/" className="inline-block">
              <div className="w-45 shrink-0">
                <img src="/PCIEVOApp.svg" alt="PCIEVO" className="w-full object-contain" />
              </div>
              <div className="mt-1 text-xs text-white/50">Custom Gaming & Workstation Systems</div>
            </Link>

            <div className="space-y-1.5 text-sm">
              <div className="font-medium text-white/90">Montréal, QC</div>
              <div className="text-white/50">By appointment • Pickup available</div>
              <div className="font-medium text-white/70">(514) 555-0199</div>
            </div>
          </div>

          {COLS.map((col) => (
            <div key={col.title} className="space-y-3">
              <h3 className="text-sm font-semibold tracking-wider text-white/90 uppercase">
                {col.title}
              </h3>
              <ul className="space-y-2">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      className="text-sm text-white/60 transition-colors hover:text-white"
                      to={l.to}
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-8 sm:flex-row">
          <div className="flex items-center gap-8 text-sm text-white/50"></div>

          <div className="text-sm text-white/40">© {year} PCiEvolution</div>
        </div>
      </div>
    </footer>
  );
}
