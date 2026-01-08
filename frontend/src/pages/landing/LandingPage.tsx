import { Link } from "react-router-dom";
import { ArrowRight, Cpu, Gpu, MemoryStick, HardDrive } from "lucide-react";

import { Button } from "@shared/components/Button";

export function LandingPage() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      <section className="relative z-10 h-200 w-full overflow-hidden border-white/10 bg-black/15 lg:max-h-180">
        <img
          src="/example_news.png"
          alt="news"
          className={[
            "h-full w-full object-cover",
            "mask-[radial-gradient(ellipse_at_center,black_60%,transparent_100%)]",
            "[-webkit-mask-image:radial-gradient(ellipse_at_center,black_60%,transparent_100%)]"
          ].join(" ")}
        />
      </section>

      <section className="relative z-10 border border-white/10 bg-black/15">
        <div className="app-container grid py-7 lg:grid-cols-3">
          <h2 className="m-auto text-3xl font-semibold tracking-tight text-balance text-white sm:text-4xl">
            PC of the month
          </h2>

          <div className="m-auto">
            <img src="/example_case.png" className="max-w-70 lg:min-w-90" />
          </div>

          <div className="m-auto space-y-5">
            <h2 className="text-2xl font-semibold tracking-tight text-balance text-white sm:text-3xl">
              The Beginner
            </h2>

            <div className="flex gap-2">
              <Cpu className="h-6 w-6 text-white/65" />
              <a className="inline text-sm font-bold text-white/65 sm:text-base">
                CPU: <span className="text-sm text-white sm:text-base">RYZEN 7 9950X3D</span>
              </a>
            </div>
            <div className="flex gap-2">
              <Gpu className="h-6 w-6 text-white/65" />
              <a className="inline text-sm font-bold text-white/65 sm:text-base">
                GPU: <span className="text-sm text-white sm:text-base">RTX 5090</span>
              </a>
            </div>
            <div className="flex gap-2">
              <MemoryStick className="h-6 w-6 text-white/65" />
              <a className="inline text-sm font-bold text-white/65 sm:text-base">
                RAM: <span className="text-sm text-white sm:text-base">64GB RAM</span>
              </a>
            </div>
            <div className="flex gap-2">
              <HardDrive className="h-6 w-6 text-white/65" />
              <a className="inline text-sm font-bold text-white/65 sm:text-base">
                SSD: <span className="text-sm text-white sm:text-base">2TB SSD</span>
              </a>
            </div>
            <Button className="m-auto max-w-50" variant="pcievo">
              View our monthly PCs <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>

      <section className="relative z-10 border border-white/10 bg-black/15">
        <div className="app-container py-12 lg:py-20">
          <h3 className="mb-8 text-3xl font-semibold tracking-tight text-white sm:text-3xl">
            Ready to ship Gaming PCs
          </h3>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <GamingPCCards name="Casual" subheader="Up to RTX 5070" to="/builds/shield" />
            <GamingPCCards name="Enthusiast" subheader="Up to RTX 5070 Ti" to="/builds/frontier" />
            <GamingPCCards name="Endgame" subheader="Up to RTX 5090" to="/builds/horizon" />
          </div>
        </div>
      </section>

      <section className="relative z-10 border border-white/10 bg-black/15">
        <div className="app-container grid py-7 lg:grid-cols-3">
          <h2 className="m-auto text-3xl font-semibold tracking-tight text-balance text-white sm:text-4xl">
            Workstation
          </h2>

          <div className="m-auto">
            <img src="/example_case.png" className="max-w-70 lg:min-w-90" />
          </div>

          <div className="m-auto flex flex-col gap-3">
            <Button className="m-auto max-w-50 min-w-50" variant="pcievo">
              View our workstations <ArrowRight className="h-4 w-4" />
            </Button>
            <Button className="max m-auto min-w-50" variant="pcievoOutline">
              Get a quote <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>

      <section className="relative z-10 border border-white/10 bg-black/15">
        <div className="app-container grid py-7 lg:grid-cols-3">
          <h2 className="m-auto text-3xl font-semibold tracking-tight text-balance text-white sm:text-4xl">
            Workstation
          </h2>

          <div className="m-auto">
            <img src="/example_case.png" className="max-w-90" />
          </div>

          <div className="m-auto flex flex-col gap-3">
            <Button className="m-auto max-w-50 min-w-50" variant="pcievo">
              View our workstations <ArrowRight className="h-4 w-4" />
            </Button>
            <Button className="max m-auto min-w-50" variant="pcievoOutline">
              Get a quote <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}

function GamingPCCards({ name, subheader, to }: { name: string; subheader: string; to: string }) {
  return (
    <Link
      to={to}
      className={[
        "group relative overflow-hidden rounded-xl border border-white/10",
        "bg-black/18 p-5 shadow-[0_35px_90px_rgba(0,0,0,0.55)]",
        "transition hover:border-white/15",
        "m-auto w-[65%]",
        "sm:w-full"
      ].join(" ")}
    >
      <div className="flex items-start justify-between">
        <div>
          <div className="text-lg font-semibold text-white">{name}</div>
          <div className="text-sm text-white/65">{subheader}</div>
        </div>
        <span className="text-sm text-white/45 transition group-hover:text-white/75">→</span>
      </div>

      <div className="m-auto mt-6 max-w-80 sm:max-w-75 md:min-w-85 lg:max-w-90 lg:min-w-78">
        <img className="h-full w-full" src="/example_case.png" />
      </div>

      <div className="pointer-events-none absolute -top-20 -right-20 h-48 w-48 rounded-full bg-red-500/12 blur-3xl transition group-hover:bg-red-500/18" />
    </Link>
  );
}
