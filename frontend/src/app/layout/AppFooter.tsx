import * as React from "react";
import { Link } from "react-router-dom";
import { Facebook, Instagram, Youtube, X } from "lucide-react";

type FooterLink = { label: string; to: string };
type FooterColumn = { title: string; links: FooterLink[] };

const COLS: FooterColumn[] = [
  {
    title: "Gaming",
    links: [
      { label: "Shield", to: "/builds/shield" },
      { label: "Frontier", to: "/builds/frontier" },
      { label: "Horizon", to: "/builds/horizon" },
      { label: "Great North", to: "/builds/great-north" }
    ]
  },
  {
    title: "Shop Now",
    links: [
      { label: "Gaming", to: "/gaming" },
      { label: "Professional", to: "/professional" },
      { label: "Ready to Ship", to: "/ready" },
      { label: "Custom Build", to: "/contact" }
    ]
  },
  {
    title: "About",
    links: [
      { label: "FAQ", to: "/faq" },
      { label: "About Us", to: "/about" },
      { label: "Warranty", to: "/warranty" },
      { label: "Returns", to: "/returns" },
      { label: "Reviews", to: "/reviews" }
    ]
  },
  {
    title: "Support",
    links: [
      { label: "Financing", to: "/financing" },
      { label: "Track Order", to: "/track" },
      { label: "Contact Us", to: "/contact" }
    ]
  }
];

function SocialIcon({
  href,
  label,
  children
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      aria-label={label}
      target="_blank"
      rel="noreferrer"
      className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/5 bg-white/5 text-white/60 transition-all hover:border-white/20 hover:bg-white/10 hover:text-white"
    >
      {children}
    </a>
  );
}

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
              <div className="text-lg font-bold tracking-tight text-white">PCiEvolution</div>
              <div className="mt-1 text-xs text-white/50">Custom Gaming & Workstation Systems</div>
            </Link>

            <div className="space-y-1.5 text-sm">
              <div className="font-medium text-white/90">Montréal, QC</div>
              <div className="text-white/50">By appointment • Pickup available</div>
              <div className="font-medium text-white/70">(514) 555-0199</div>
            </div>

            <div className="flex items-center gap-2 pt-2">
              <SocialIcon href="https://facebook.com" label="Facebook">
                <Facebook className="h-4 w-4" />
              </SocialIcon>
              <SocialIcon href="https://instagram.com" label="Instagram">
                <Instagram className="h-4 w-4" />
              </SocialIcon>
              <SocialIcon href="https://youtube.com" label="YouTube">
                <Youtube className="h-4 w-4" />
              </SocialIcon>
              <SocialIcon href="https://x.com" label="X">
                <X className="h-4 w-4" />
              </SocialIcon>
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
          <div className="flex items-center gap-8 text-sm text-white/50">
            <Link className="transition-colors hover:text-white" to="/terms">
              Terms
            </Link>
            <Link className="transition-colors hover:text-white" to="/privacy">
              Privacy
            </Link>
          </div>

          <div className="text-sm text-white/40">© {year} PCiEvolution</div>
        </div>
      </div>
    </footer>
  );
}
