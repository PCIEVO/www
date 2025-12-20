import { Outlet } from "react-router-dom";
import { AppHeader } from "./AppHeader";
import { AppFooter } from "./AppFooter";

export function AppLayout() {
  return (
    <div className="relative flex min-h-screen flex-col">
      <div className="bg-pcievo-bg pointer-events-none fixed inset-0" />
      <div className="bg-pcievo-nebula pointer-events-none fixed inset-0" />
      <div className="bg-pcievo-bokeh pointer-events-none fixed inset-0" />
      <div className="bg-modern-noise pointer-events-none fixed inset-0 opacity-80" />
      <div className="bg-pcievo-spotlight pointer-events-none fixed inset-0 opacity-70" />
      <div className="bg-pcievo-scanlines pointer-events-none fixed inset-0" />
      <div className="pointer-events-none fixed inset-0 bg-linear-to-b from-black/25 via-transparent to-black/70" />

      <header className="sticky top-0 z-50">
        <AppHeader />
      </header>

      <main className="text-foreground relative z-0 flex-1">
        <Outlet />
      </main>

      <AppFooter />
    </div>
  );
}
