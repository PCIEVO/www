import { Link } from "react-router-dom";
import { ArrowRight, Shield, Gauge, Cpu, Sparkles } from "lucide-react";

import { Button } from "@shared/components/Button";
import { Badge } from "@shared/components/Badge";

export function LandingPage1() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      <section className="relative z-10">
        <div className="app-container grid items-center gap-10 py-14 lg:grid-cols-2 lg:py-20">
          <ProductStage />

          <div className="space-y-5">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="outline">Gaming PCs</Badge>
              <Badge variant="outline">Built in Canada</Badge>
            </div>

            <h1 className="text-4xl font-semibold tracking-tight text-balance text-white sm:text-5xl">
              Built, tuned,
              <span className="text-gradient-pcievo block"> stress-tested.</span>
            </h1>

            <p className="max-w-xl text-sm leading-relaxed text-white/65 sm:text-base">
              Boutique gaming and workstation builds with clean airflow, quiet curves, and
              documented benchmarks. No gimmicks — just systems that run hard and stay stable.
            </p>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Link to="/builds" className="w-full sm:w-auto">
                <Button variant="pcievo" className="w-full">
                  Shop Products <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link to="/contact" className="w-full sm:w-auto">
                <Button variant="pcievoOutline" className="w-full">
                  Get a Quote
                </Button>
              </Link>
            </div>

            <div className="pt-3 text-xs text-white/45">
              Typical lead time <span className="text-white/70">3–7 days</span>. Warranty options
              available.
            </div>
          </div>
        </div>
      </section>

      <section className="relative z-10 border-y border-white/10 bg-black/15">
        <div className="app-container flex flex-wrap items-center justify-center gap-10 py-8 text-white/35">
          <LogoMark label="AMD" />
          <LogoMark label="Intel" />
          <LogoMark label="NVIDIA" />
          <LogoMark label="ASUS" />
          <LogoMark label="MSI" />
          <LogoMark label="Corsair" />
        </div>
      </section>

      <section className="relative z-10">
        <div className="app-container grid items-center gap-10 py-14 lg:grid-cols-2 lg:py-20">
          <div className="space-y-5">
            <Badge variant="outline">Gaming Tier</Badge>

            <h2 className="text-3xl font-semibold tracking-tight text-balance text-white sm:text-4xl">
              EVO Shield
            </h2>

            <p className="max-w-xl text-sm leading-relaxed text-white/65 sm:text-base">
              The best value-to-performance gaming system — tuned for high FPS and low noise, with a
              clean upgrade path.
            </p>

            <div className="text-sm text-white/70">
              From <span className="font-semibold text-white">$1499 CAD</span>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Link to="/builds/shield" className="w-full sm:w-auto">
                <Button variant="pcievo" className="w-full">
                  Buy now <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link to="/builds/shield" className="w-full sm:w-auto">
                <Button variant="pcievoOutline" className="w-full">
                  Learn about Shield
                </Button>
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-3 text-xs text-white/45">
              <MiniTag icon={<Gauge className="h-4 w-4" />} text="High FPS profile" />
              <MiniTag icon={<Shield className="h-4 w-4" />} text="Stability tested" />
              <MiniTag icon={<Cpu className="h-4 w-4" />} text="Balanced thermals" />
            </div>
          </div>

          <ProductStage variant="right" />
        </div>
      </section>

      <section className="relative z-10">
        <div className="app-container grid items-center gap-10 pt-8 pb-20 lg:grid-cols-2 lg:pt-10 lg:pb-28">
          <ProductStage />

          <div className="space-y-5">
            <Badge variant="outline">Next-Gen Tier</Badge>

            <h2 className="text-3xl font-semibold tracking-tight text-balance text-white sm:text-4xl">
              EVO Frontier
            </h2>

            <p className="max-w-xl text-sm leading-relaxed text-white/65 sm:text-base">
              Level up for 4K gaming and creator workloads with extra headroom. Quiet tuning,
              airflow-first layout, and documented benchmarks.
            </p>

            <div className="text-sm text-white/70">
              From <span className="font-semibold text-white">$1949 CAD</span>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Link to="/builds/frontier" className="w-full sm:w-auto">
                <Button variant="pcievo" className="w-full">
                  Buy now <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link to="/builds/frontier" className="w-full sm:w-auto">
                <Button variant="pcievoOutline" className="w-full">
                  Learn about Frontier
                </Button>
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-3 text-xs text-white/45">
              <MiniTag icon={<Sparkles className="h-4 w-4" />} text="Benchmark report" />
              <MiniTag icon={<Shield className="h-4 w-4" />} text="Thermal validated" />
              <MiniTag icon={<Gauge className="h-4 w-4" />} text="Quiet curve tuned" />
            </div>
          </div>
        </div>
      </section>

      <section className="relative z-10">
        <div className="app-container py-14 lg:py-20">
          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-black/20 shadow-[0_35px_110px_rgba(0,0,0,0.65)]">
            <div className="absolute inset-0">
              <div className="absolute inset-0 bg-linear-to-r from-black/80 via-black/55 to-black/25" />
              <div className="absolute inset-0 bg-linear-to-t from-black/75 via-transparent to-black/35" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_40%,rgba(229,57,53,0.18),transparent_55%)]" />
              <div className="bg-modern-noise absolute inset-0 opacity-70" />
            </div>

            <div className="relative px-6 py-14 sm:px-10 sm:py-16">
              <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
                <div className="mb-4 h-16 w-16 rounded-2xl border border-white/10 bg-black/30" />
                <h3 className="text-3xl font-semibold tracking-tight text-balance text-white sm:text-4xl">
                  Top Tier Warranty & Support
                </h3>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/65 sm:text-base">
                  Every PCIEVO build is validated, documented, and backed by real people who
                  actually build PCs. Fast help, clear answers, no runaround.
                </p>
              </div>

              <div className="mx-auto mt-10 grid max-w-4xl gap-8 md:grid-cols-2">
                <WarrantyStat
                  years="3 Years"
                  title="Component Warranty"
                  body="Replacement or repair coverage for eligible faulty components from the purchase date."
                />
                <WarrantyStat
                  years="5 Years"
                  title="Labour Warranty"
                  body="We’ve got you covered for assembly, tuning, and troubleshooting help for years."
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative z-10">
        <div className="app-container pb-16 lg:pb-24">
          <div className="mb-8 flex items-end justify-between gap-6">
            <h3 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              Explore Products
            </h3>
            <Link to="/builds" className="text-sm text-white/60 hover:text-white">
              View all builds →
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <ProductCard name="Shield" price="From $1499 CAD" to="/builds/shield" />
            <ProductCard name="Frontier" price="From $1949 CAD" to="/builds/frontier" />
            <ProductCard name="Horizon" price="From $2769 CAD" to="/builds/horizon" />
            <ProductCard name="Great North" price="From $4529 CAD" to="/builds/great-north" />
          </div>
        </div>
      </section>
    </div>
  );
}

function ProductStage({ variant }: { variant?: "right" }) {
  return (
    <div
      className={[
        "relative mx-auto w-full max-w-140",
        "rounded-xl border border-white/10 bg-black/20 shadow-[0_35px_110px_rgba(0,0,0,0.65)]",
        "pcievo-hero-surface",
        "overflow-hidden",
        variant === "right" ? "lg:order-2" : ""
      ].join(" ")}
    >
      <div className="relative aspect-16/11">
        <div className="absolute inset-0 bg-linear-to-br from-white/5 via-transparent to-red-500/10" />
        <div className="absolute top-10 -left-24 h-72 w-72 rounded-full bg-red-500/15 blur-3xl" />
        <div className="absolute -right-24 bottom-10 h-72 w-72 rounded-full bg-white/8 blur-3xl" />

        <div className="absolute inset-10 rounded-lg border border-white/10 bg-black/30">
          <div className="absolute top-6 left-6 h-10 w-10 rounded-md border border-white/10 bg-black/40" />
          <div className="absolute top-6 right-6 flex gap-2">
            <FanDot />
            <FanDot />
            <FanDot />
          </div>
          <div className="absolute right-6 bottom-6 left-6 h-10 rounded-md border border-white/10 bg-black/35" />
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-white/10 bg-black/25 px-4 py-3 text-[11px] text-white/45">
        <span className="font-mono tracking-wide">PCIEVO / PRODUCT / HERO</span>
        <span className="font-mono">render=placeholder</span>
      </div>
    </div>
  );
}

function FanDot() {
  return (
    <span className="h-4 w-4 rounded-full border border-white/10 bg-white/10 shadow-[0_0_18px_rgba(229,57,53,0.25)]" />
  );
}

function LogoMark({ label }: { label: string }) {
  return (
    <span className="font-mono text-[12px] tracking-[0.28em] text-white/35 select-none">
      {label}
    </span>
  );
}

function MiniTag({ icon, text }: { icon: React.ReactNode; text: string }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/20 px-3 py-1">
      <span className="text-white/65">{icon}</span>
      <span className="font-mono text-[11px] tracking-wide text-white/55">{text}</span>
    </span>
  );
}

function WarrantyStat({ years, title, body }: { years: string; title: string; body: string }) {
  return (
    <div className="rounded-xl border border-white/10 bg-black/20 p-6 shadow-[0_0_0_1px_rgba(255,255,255,0.04)]">
      <div className="text-3xl font-semibold text-white">{years}</div>
      <div className="mt-1 text-sm font-medium text-white/80">{title}</div>
      <p className="mt-4 text-sm leading-relaxed text-white/60">{body}</p>
    </div>
  );
}

function ProductCard({ name, price, to }: { name: string; price: string; to: string }) {
  return (
    <Link
      to={to}
      className={[
        "group relative overflow-hidden rounded-xl border border-white/10",
        "bg-black/18 p-5 shadow-[0_35px_90px_rgba(0,0,0,0.55)]",
        "transition hover:border-white/15"
      ].join(" ")}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="text-lg font-semibold text-white">{name}</div>
          <div className="text-sm text-white/65">{price}</div>
        </div>
        <span className="text-sm text-white/45 transition group-hover:text-white/75">→</span>
      </div>

      <div className="mt-6 aspect-4/3 rounded-lg border border-white/10 bg-black/25">
        <div className="h-full w-full bg-[radial-gradient(circle_at_40%_30%,rgba(255,255,255,0.08),transparent_60%)]" />
      </div>

      <div className="pointer-events-none absolute -top-20 -right-20 h-48 w-48 rounded-full bg-red-500/12 blur-3xl transition group-hover:bg-red-500/18" />
    </Link>
  );
}
