import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowRight, ShoppingCart, ChevronDown, ChevronRight, X, Menu } from "lucide-react";

import { Button } from "@shared/components/Button";

type HeaderProps = {
  subtitle?: string;
  className?: string;
};

type DropdownItem = {
  label: string;
  to: string;
  description?: string;
};

type MegaCard = {
  title: string;
  description: string;
  to: string;
};

type MegaSection = {
  browseTitle: string;
  browseItems: DropdownItem[];

  exploreTitle: string;
  exploreCards: MegaCard[];

  featuredTitle?: string;
  featuredDescription?: string;
  featuredTo?: string;
  featuredCtaLabel?: string;
};

type NavItem = {
  label: string;
  to?: string;
  mega?: MegaSection;
  dropdown?: DropdownItem[];
};

const NAV_ITEMS: NavItem[] = [
  {
    label: "Gaming",
    mega: {
      browseTitle: "Browse Collection",
      browseItems: [
        { label: "Shield", to: "/builds/shield", description: "Best price to performance" },
        { label: "Frontier", to: "/builds/frontier", description: "Unlock your gaming journey" },
        { label: "Horizon", to: "/builds/horizon", description: "Advanced level gaming" },
        { label: "Great North", to: "/builds/great-north", description: "The ultimate gaming PC" }
      ],
      exploreTitle: "Explore more",
      exploreCards: [
        {
          title: "Shop all Gaming PCs",
          description: "Browse all PCs and quickly compare",
          to: "/gaming"
        },
        {
          title: "Ready to Ship",
          description: "Systems that ship fast (limited stock)",
          to: "/gaming/ready-to-ship"
        },
        {
          title: "Custom Build",
          description: "Configure your own build, start to finish",
          to: "/custom-build"
        }
      ],
      featuredTitle: "Need help choosing?",
      featuredDescription:
        "Tell us your budget & games — we’ll recommend a build that stays cool and stable.",
      featuredTo: "/contact",
      featuredCtaLabel: "Get a Quote"
    }
  },
  {
    label: "Professional",
    mega: {
      browseTitle: "Workstations",
      browseItems: [
        {
          label: "Workstations",
          to: "/professional/workstations",
          description: "High-performance systems"
        },
        {
          label: "Content Creation",
          to: "/professional/content",
          description: "For creators and editors"
        },
        {
          label: "3D Rendering",
          to: "/professional/rendering",
          description: "Optimized for rendering"
        },
        { label: "Data Science", to: "/professional/data", description: "AI and machine learning" }
      ],
      exploreTitle: "Explore more",
      exploreCards: [
        {
          title: "Shop all Workstations",
          description: "Quiet, tuned builds for production workloads",
          to: "/professional"
        },
        {
          title: "Recommended Specs",
          description: "Pick by workload: editing, CAD, ML, rendering",
          to: "/professional/recommendations"
        },
        {
          title: "Business / Bulk Orders",
          description: "Consistent SKUs, invoicing, and deployment support",
          to: "/professional/business"
        }
      ],
      featuredTitle: "Consult a build engineer",
      featuredDescription: "We’ll match CPU/GPU/RAM to your apps and keep thermals under control.",
      featuredTo: "/contact",
      featuredCtaLabel: "Talk to Us"
    }
  },
  {
    label: "About",
    dropdown: [
      { label: "About Us", to: "/about" },
      { label: "FAQ", to: "/faq" },
      { label: "Warranty", to: "/warranty" },
      { label: "Returns", to: "/returns" },
      { label: "Reviews", to: "/reviews" }
    ]
  },
  { label: "Financing", to: "/financing" },
  {
    label: "Support",
    dropdown: [
      { label: "Contact Us", to: "/contact" },
      { label: "Track Order", to: "/track" },
      { label: "FAQ", to: "/faq" }
    ]
  }
];

function useOnClickOutside(
  refs: Array<React.RefObject<HTMLElement>>,
  handler: () => void,
  enabled: boolean
) {
  useEffect(() => {
    if (!enabled) return;

    const onDown = (e: MouseEvent | TouchEvent) => {
      const target = e.target as Node | null;
      if (!target) return;

      const isInside = refs.some((r) => {
        const el = r.current;
        return el ? el.contains(target) : false;
      });

      if (!isInside) handler();
    };

    document.addEventListener("mousedown", onDown);
    document.addEventListener("touchstart", onDown, { passive: true });

    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("touchstart", onDown);
    };
  }, [refs, handler, enabled]);
}

function MegaMenu({ item, onNavigate }: { item: NavItem; onNavigate: () => void }) {
  const mega = item.mega!;
  return (
    <div className="w-full">
      <div className="app-container">
        <div className="grid grid-cols-12 gap-6 py-6">
          <div className="col-span-12 md:col-span-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div className="text-xs font-semibold tracking-wider text-white/80 uppercase">
                {mega.browseTitle}
              </div>
              <div className="text-xs text-white/35">Explore</div>
            </div>

            <div className="mt-3 space-y-1">
              {mega.browseItems.map((dropItem) => (
                <Link
                  key={dropItem.to}
                  to={dropItem.to}
                  onClick={onNavigate}
                  className="group flex items-center gap-3 rounded-xl px-3 py-3 transition hover:bg-white/6"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-black/30 transition group-hover:border-white/20 group-hover:bg-white/4">
                    <div className="text-sm font-bold text-white/75">
                      {dropItem.label.charAt(0)}
                    </div>
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-medium text-white/90 transition group-hover:text-white">
                      {dropItem.label}
                    </div>
                    {dropItem.description && (
                      <div className="mt-0.5 text-xs text-white/45 transition group-hover:text-white/60">
                        {dropItem.description}
                      </div>
                    )}
                  </div>

                  <ChevronRight className="h-4 w-4 text-white/25 transition group-hover:text-white/50" />
                </Link>
              ))}
            </div>

            <div className="mt-4 rounded-xl border border-white/10 bg-black/20 px-4 py-3">
              <Link
                to={item.label === "Gaming" ? "/gaming" : "/professional"}
                onClick={onNavigate}
                className="group flex items-center justify-between text-sm font-medium text-white/85 transition hover:text-white"
              >
                <span>
                  {item.label === "Gaming" ? "Shop all Gaming PCs" : "Shop all Workstations"}
                </span>
                <ChevronRight className="h-4 w-4 text-white/40 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>

          <div className="col-span-12 md:col-span-5">
            <div className="border-b border-white/10 pb-3">
              <div className="text-xs font-semibold tracking-wider text-white/80 uppercase">
                {mega.exploreTitle}
              </div>
            </div>

            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {mega.exploreCards.map((c) => (
                <Link
                  key={c.to}
                  to={c.to}
                  onClick={onNavigate}
                  className="group relative overflow-hidden rounded-2xl border border-white/10 bg-black/20 p-4 transition hover:bg-white/4"
                >
                  <div className="pointer-events-none absolute -top-10 -right-10 h-28 w-28 rounded-full bg-red-500/10 blur-2xl" />
                  <div className="relative">
                    <div className="text-sm font-semibold text-white/90 transition group-hover:text-white">
                      {c.title}
                    </div>
                    <div className="mt-1 text-xs text-white/50 transition group-hover:text-white/60">
                      {c.description}
                    </div>
                    <div className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-white/70 transition group-hover:text-white">
                      Learn more <ChevronRight className="h-3.5 w-3.5" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          <div className="col-span-12 md:col-span-3">
            <div className="border-b border-white/10 pb-3">
              <div className="text-xs font-semibold tracking-wider text-white/80 uppercase">
                Featured
              </div>
            </div>

            <div className="mt-3 rounded-2xl border border-white/10 bg-linear-to-b from-black/25 to-black/10 p-5">
              <div className="text-sm font-semibold text-white/90">
                {mega.featuredTitle ?? "Featured"}
              </div>
              <div className="mt-2 text-xs leading-relaxed text-white/55">
                {mega.featuredDescription ?? "Explore builds, benchmarks, and options."}
              </div>

              {mega.featuredTo && (
                <div className="mt-4">
                  <Link to={mega.featuredTo} onClick={onNavigate}>
                    <Button variant="pcievo" className="w-full justify-center">
                      {mega.featuredCtaLabel ?? "Learn More"} <ArrowRight className="h-4 w-4" />
                    </Button>
                  </Link>
                </div>
              )}
            </div>

            <div className="mt-3 text-[11px] text-white/35">
              Typical lead time 3–7 days. Warranty options available.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SimpleDropdown({ item, onNavigate }: { item: NavItem; onNavigate: () => void }) {
  const hasDescriptions = item.dropdown?.some((d) => d.description);

  return (
    <div className="app-container">
      <div className="py-4">
        <div className="grid grid-cols-12 gap-4">
          <div className="col-span-12 md:col-span-4">
            <div className="text-xs font-semibold tracking-wider text-white/80 uppercase">
              {item.label}
            </div>
            <div className="mt-2 text-xs text-white/45">Quick links and support resources.</div>
          </div>

          <div className="col-span-12 md:col-span-8">
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {item.dropdown?.map((dropItem) => (
                <Link
                  key={dropItem.to}
                  to={dropItem.to}
                  onClick={onNavigate}
                  className="group flex items-center justify-between rounded-xl border border-white/10 bg-black/15 px-4 py-3 transition hover:bg-white/4"
                >
                  <div>
                    <div className="text-sm font-medium text-white/90 transition group-hover:text-white">
                      {dropItem.label}
                    </div>
                    {hasDescriptions && dropItem.description && (
                      <div className="mt-0.5 text-xs text-white/45">{dropItem.description}</div>
                    )}
                  </div>
                  <ChevronRight className="h-4 w-4 text-white/35 transition group-hover:text-white/55" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function NavItemButton({
  item,
  isOpen,
  onToggle
}: {
  item: NavItem;
  isOpen: boolean;
  onToggle: () => void;
}) {
  if (!item.dropdown && !item.mega) {
    return (
      <Link to={item.to!} className="transition-colors hover:text-white">
        {item.label}
      </Link>
    );
  }

  return (
    <button
      type="button"
      onClick={onToggle}
      className="flex items-center gap-1 transition-colors hover:text-white"
      aria-expanded={isOpen}
      aria-haspopup="menu"
    >
      {item.label}
      <ChevronDown className={`h-3.5 w-3.5 transition-transform ${isOpen ? "rotate-180" : ""}`} />
    </button>
  );
}

function MobileNav({
  open,
  onClose,
  subtitle,
  navItems
}: {
  open: boolean;
  onClose: () => void;
  subtitle: string;
  navItems: NavItem[];
}) {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  const toggle = (label: string) => {
    setExpanded((p) => ({ ...p, [label]: !p[label] }));
  };

  const renderLinksForItem = (item: NavItem) => {
    if (item.mega) {
      const mega = item.mega;
      return (
        <div className="mt-3 space-y-2">
          <div className="text-[11px] font-semibold tracking-wider text-white/60 uppercase">
            {mega.browseTitle}
          </div>
          <div className="space-y-1">
            {mega.browseItems.map((d) => (
              <Link
                key={d.to}
                to={d.to}
                onClick={onClose}
                className="flex items-center justify-between rounded-xl border border-white/10 bg-black/20 px-3 py-3 text-sm text-white/80 transition hover:bg-white/5"
              >
                <div className="min-w-0">
                  <div className="font-medium text-white/90">{d.label}</div>
                  {d.description && (
                    <div className="mt-0.5 text-xs text-white/45">{d.description}</div>
                  )}
                </div>
                <ChevronRight className="h-4 w-4 text-white/35" />
              </Link>
            ))}
          </div>

          <div className="mt-4 text-[11px] font-semibold tracking-wider text-white/60 uppercase">
            {mega.exploreTitle}
          </div>
          <div className="space-y-1">
            {mega.exploreCards.map((c) => (
              <Link
                key={c.to}
                to={c.to}
                onClick={onClose}
                className="flex items-center justify-between rounded-xl border border-white/10 bg-black/15 px-3 py-3 text-sm text-white/80 transition hover:bg-white/5"
              >
                <div className="min-w-0">
                  <div className="font-medium text-white/90">{c.title}</div>
                  <div className="mt-0.5 text-xs text-white/45">{c.description}</div>
                </div>
                <ChevronRight className="h-4 w-4 text-white/35" />
              </Link>
            ))}
          </div>

          {mega.featuredTo && (
            <div className="mt-4">
              <Link to={mega.featuredTo} onClick={onClose}>
                <Button variant="pcievo" className="w-full justify-center">
                  {mega.featuredCtaLabel ?? "Learn More"} <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          )}
        </div>
      );
    }

    if (item.dropdown) {
      return (
        <div className="mt-3 space-y-1">
          {item.dropdown.map((d) => (
            <Link
              key={d.to}
              to={d.to}
              onClick={onClose}
              className="flex items-center justify-between rounded-xl border border-white/10 bg-black/15 px-3 py-3 text-sm text-white/80 transition hover:bg-white/5"
            >
              <span className="font-medium text-white/90">{d.label}</span>
              <ChevronRight className="h-4 w-4 text-white/35" />
            </Link>
          ))}
        </div>
      );
    }

    return null;
  };

  return (
    <>
      <div
        className={[
          "fixed inset-0 z-60",
          "backdrop-blur-md",
          "bg-black/60",
          "transition-opacity duration-200",
          open ? "opacity-100" : "pointer-events-none opacity-0"
        ].join(" ")}
        onClick={onClose}
      />

      <aside
        className={[
          "fixed inset-0 z-70 h-dvh w-full",
          "bg-neutral-950/95",
          "shadow-[0_30px_80px_rgba(0,0,0,0.8)]",
          "transition-transform duration-200 ease-out",
          "md:inset-y-0 md:right-0 md:left-auto md:w-105 md:max-w-[85vw]",
          "md:border-l md:border-white/10",

          open ? "translate-x-0" : "translate-x-full"
        ].join(" ")}
        aria-hidden={!open}
      >
        <div className="flex items-center justify-between border-b border-white/10 px-4 py-4">
          <Link to="/" onClick={onClose} className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-md border border-white/10 bg-black/30 p-1.5">
              <img src="/PCIEVOApp.svg" alt="PCIEVO" className="h-full w-full object-contain" />
            </div>
            <div className="leading-tight">
              <div className="text-sm font-semibold text-white">PCiEvolution</div>
              <div className="font-mono text-[11px] tracking-wide text-white/45">{subtitle}</div>
            </div>
          </Link>

          <button
            type="button"
            onClick={onClose}
            className="grid h-9 w-9 place-items-center rounded-md border border-white/10 bg-black/30 text-white/70 transition hover:bg-white/5 hover:text-white"
            aria-label="Close menu"
          >
            <X className="h-4.5 w-4.5" />
          </button>
        </div>

        <div className="max-h-[calc(100dvh-64px)] overflow-y-auto px-4 py-4">
          <div className="space-y-2">
            {navItems.map((item) => {
              const hasPanel = !!item.mega || !!item.dropdown;
              const isExpanded = !!expanded[item.label];

              if (!hasPanel) {
                return (
                  <Link
                    key={item.label}
                    to={item.to!}
                    onClick={onClose}
                    className="flex items-center justify-between rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white/80 transition hover:bg-white/5"
                  >
                    <span className="font-medium text-white/90">{item.label}</span>
                    <ChevronRight className="h-4 w-4 text-white/35" />
                  </Link>
                );
              }

              return (
                <div key={item.label} className="rounded-2xl border border-white/10 bg-black/20">
                  <button
                    type="button"
                    onClick={() => toggle(item.label)}
                    className="flex w-full items-center justify-between px-4 py-3 text-sm text-white/80"
                    aria-expanded={isExpanded}
                  >
                    <span className="font-medium text-white/90">{item.label}</span>
                    <ChevronDown
                      className={[
                        "h-4 w-4 text-white/45 transition-transform",
                        isExpanded ? "rotate-180" : ""
                      ].join(" ")}
                    />
                  </button>

                  <div
                    className={[
                      "grid transition-[grid-template-rows,opacity] duration-200 ease-out",
                      isExpanded ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    ].join(" ")}
                  >
                    <div className="overflow-hidden px-4 pb-4">{renderLinksForItem(item)}</div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-5 grid grid-cols-2 gap-2">
            <Link to="/builds" onClick={onClose}>
              <Button variant="pcievoOutline" className="w-full justify-center">
                <ShoppingCart className="h-4 w-4" />
                Shop
              </Button>
            </Link>

            <Link to="/contact" onClick={onClose}>
              <Button variant="pcievo" className="w-full justify-center">
                Quote <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>

          <div className="mt-4 text-[11px] text-white/35">
            Typical lead time 3–7 days. Warranty options available.
          </div>
        </div>
      </aside>
    </>
  );
}

export function AppHeader({
  subtitle = "Custom Gaming & Workstation Systems",
  className
}: HeaderProps) {
  const [openLabel, setOpenLabel] = useState<string | null>(null);
  const [menuVisible, setMenuVisible] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const closeTimerRef = useRef<number | null>(null);

  const headerRef = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const location = useLocation();
  const isOpen = useCallback((label: string) => openLabel === label, [openLabel]);

  const closingLabelRef = useRef<string | null>(null);

  const beginClose = useCallback((labelToClose: string | null) => {
    setMenuVisible(false);
    closingLabelRef.current = labelToClose;

    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    closeTimerRef.current = window.setTimeout(() => {
      if (closingLabelRef.current === labelToClose) {
        setOpenLabel(null);
        closingLabelRef.current = null;
      }
    }, 180);
  }, []);

  const openMenu = useCallback((label: string) => {
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    closeTimerRef.current = null;
    closingLabelRef.current = null;

    setOpenLabel(label);
    requestAnimationFrame(() => setMenuVisible(true));
  }, []);

  const closeMenu = useCallback(() => {
    beginClose(openLabel);
  }, [beginClose, openLabel]);

  const toggle = useCallback(
    (label: string) => {
      if (openLabel === label) {
        beginClose(label);
        return;
      }
      openMenu(label);
    },
    [openLabel, beginClose, openMenu]
  );

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  useOnClickOutside([headerRef as any, menuRef], closeMenu, openLabel !== null);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (openLabel) closeMenu();
    setMobileOpen(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname]);

  useEffect(() => {
    if (!openLabel) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeMenu();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [openLabel, closeMenu]);

  const activeItem = NAV_ITEMS.find((n) => n.label === openLabel) ?? null;

  return (
    <header
      ref={headerRef}
      className={[
        "relative z-50 border-b border-white/10 bg-black/25 backdrop-blur-md",
        className ?? ""
      ].join(" ")}
    >
      <div className="app-container flex items-center justify-between gap-4 py-4">
        <Link to="/" className="flex shrink-0 items-center gap-3">
          <div className="h-9 w-9 shrink-0 rounded-md border border-white/10 bg-black/30 p-1.5">
            <img src="/PCIEVOApp.svg" alt="PCIEVO" className="h-full w-full object-contain" />
          </div>

          <div className="min-w-0 leading-tight">
            <div className="text-sm font-semibold whitespace-nowrap text-white">PCiEvolution</div>

            <div className="truncate font-mono text-[11px] tracking-wide text-white/45">
              {subtitle}
            </div>
          </div>
        </Link>

        <nav className="hidden min-w-0 flex-1 items-center justify-center lg:flex">
          <div className="flex w-full justify-center overflow-x-auto px-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <div className="flex min-w-max items-center gap-4 text-sm text-white/70 lg:gap-6">
              {NAV_ITEMS.map((item) => (
                <NavItemButton
                  key={item.label}
                  item={item}
                  isOpen={isOpen(item.label)}
                  onToggle={() => toggle(item.label)}
                />
              ))}
            </div>
          </div>
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <Link to="/builds" className="hidden sm:block">
            <Button variant="pcievoOutline">
              <ShoppingCart className="h-4 w-4" />
              Shop Now
            </Button>
          </Link>

          <Link to="/contact" className="hidden sm:block">
            <Button variant="pcievo">
              Get a Quote <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="grid h-10 w-10 place-items-center rounded-md border border-white/10 bg-black/30 text-white/70 transition hover:bg-white/5 hover:text-white lg:hidden"
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>

      {activeItem && (activeItem.mega || activeItem.dropdown) && (
        <div ref={menuRef} className="relative hidden lg:block">
          <div className="absolute inset-x-0 top-0 h-px bg-white/10" />
          <div className="absolute top-full right-0 left-0">
            <div
              className={[
                "relative border-t border-white/10",
                "bg-neutral-950/85 backdrop-blur-xl",
                "shadow-[0_30px_80px_rgba(0,0,0,0.65)]",
                "origin-top transition-all duration-200 ease-out",
                menuVisible
                  ? "translate-y-0 scale-y-100 opacity-100"
                  : "pointer-events-none -translate-y-2 scale-y-[0.98] opacity-0"
              ].join(" ")}
            >
              <div className="pointer-events-none absolute inset-0 bg-black/35" />
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(900px_circle_at_20%_20%,rgba(239,68,68,0.12),transparent_55%),radial-gradient(700px_circle_at_80%_30%,rgba(255,255,255,0.05),transparent_55%)]" />

              <div className="relative">
                {activeItem.mega ? (
                  <MegaMenu item={activeItem} onNavigate={closeMenu} />
                ) : (
                  <SimpleDropdown item={activeItem} onNavigate={closeMenu} />
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      <MobileNav
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        subtitle={subtitle}
        navItems={NAV_ITEMS}
      />
    </header>
  );
}
