import { Link, isRouteErrorResponse, useRouteError } from "react-router-dom";
import { AlertTriangle, ArrowLeft, Home, RefreshCcw } from "lucide-react";

import { Button } from "@shared/components/Button";
import { Pill } from "@shared/components/Pill";
import { Panel, PanelInner, HeaderStrip, Rail } from "@shared/components/Panel";

interface ErrorDetails {
  status: number;
  statusText: string;
  message: string;
  stack?: string;
}

function getErrorDetails(error: unknown): ErrorDetails {
  if (isRouteErrorResponse(error)) {
    return {
      status: error.status,
      statusText: error.statusText,
      message: error.data?.message || error.statusText || "An error occurred"
    };
  }

  if (error instanceof Error) {
    return {
      status: 500,
      statusText: "Internal Server Error",
      message: error.message,
      stack: error.stack
    };
  }

  return {
    status: 500,
    statusText: "Unknown Error",
    message: "An unexpected error occurred"
  };
}

function getErrorTitle(status: number) {
  switch (status) {
    case 404:
      return "Page Not Found";
    case 403:
      return "Access Forbidden";
    case 401:
      return "Unauthorized";
    case 500:
      return "Internal Server Error";
    case 503:
      return "Service Unavailable";
    default:
      return "Something Went Wrong";
  }
}

function getErrorDescription(status: number) {
  switch (status) {
    case 404:
      return "The page you're looking for doesn't exist or has been moved.";
    case 403:
      return "You don't have permission to access this resource.";
    case 401:
      return "You need to be authenticated to access this resource.";
    case 500:
      return "Our server encountered an error processing your request.";
    case 503:
      return "The service is temporarily unavailable. Please try again later.";
    default:
      return "We encountered an unexpected error. Please try again.";
  }
}

function GpuEmblem() {
  return (
    <div className="relative grid h-14 w-14 place-items-center">
      <div className="absolute inset-0 rounded-md border border-white/10 bg-black/40 shadow-[0_0_0_1px_rgba(255,255,255,0.04)]" />
      <div className="absolute -inset-1 rounded-md border border-red-500/15" />

      <div className="relative grid h-11 w-11 place-items-center rounded-sm border border-white/15 bg-black/30 shadow-inner shadow-black/40">
        <div className="absolute top-1 left-1 h-1.5 w-1.5 rounded-[2px] bg-white/10" />
        <div className="absolute top-1 right-1 h-1.5 w-1.5 rounded-[2px] bg-red-500/20" />
        <div className="absolute bottom-1 left-1 h-1.5 w-1.5 rounded-[2px] bg-white/10" />
        <div className="absolute right-1 bottom-1 h-1.5 w-1.5 rounded-[2px] bg-white/10" />

        <div className="absolute top-1/2 left-0 h-px w-full -translate-y-1/2 bg-white/5" />
        <div className="absolute top-0 left-1/2 h-full w-px -translate-x-1/2 bg-white/5" />

        <img
          src="/PCIEVOTransparencyApp.svg"
          alt="PCIEVO"
          className="h-9 w-9 object-contain drop-shadow-[0_0_8px_rgba(255,0,0,0.35)]"
          draggable={false}
        />
      </div>
    </div>
  );
}

export function ErrorPage() {
  const error = useRouteError();
  const errorDetails = getErrorDetails(error);
  const isDevelopment = import.meta.env.DEV;

  const handleRefresh = () => window.location.reload();
  const handleGoBack = () => window.history.back();

  return (
    <div className="bg-pcievo-bg relative min-h-screen overflow-hidden">
      <div className="bg-pcievo-grid pointer-events-none absolute inset-0 opacity-[0.55]" />
      <div className="bg-pcievo-spotlight pointer-events-none absolute inset-0 opacity-70" />
      <div className="pointer-events-none absolute inset-0 bg-linear-to-b from-black/30 via-transparent to-black/60" />

      <main className="mx-auto flex min-h-screen max-w-6xl items-center px-4 py-16 sm:px-6 lg:px-8">
        <div className="relative mx-auto w-full max-w-3xl">
          <Rail />

          <Panel>
            <PanelInner>
              <HeaderStrip className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <GpuEmblem />

                  <div className="space-y-1">
                    <div className="flex items-center gap-3">
                      <Pill code={errorDetails.status} label="Error" />

                      <span className="font-mono text-[11px] tracking-wide text-white/45">
                        {errorDetails.statusText}
                      </span>
                    </div>

                    <div className="font-mono text-[11px] tracking-wide text-white/40">
                      PCIEVO / ROUTER / FAULT
                    </div>
                  </div>
                </div>

                <div className="hidden font-mono text-[11px] tracking-wide text-white/35 sm:block">
                  {new Date().toISOString().replace("T", " ").slice(0, 19)}Z
                </div>
              </HeaderStrip>

              <div className="px-6 py-8 sm:px-10">
                <div className="grid gap-6">
                  <div className="space-y-2">
                    <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                      {getErrorTitle(errorDetails.status)}
                    </h1>
                    <p className="max-w-2xl text-sm leading-relaxed text-white/60">
                      {getErrorDescription(errorDetails.status)}
                    </p>
                  </div>

                  <div className="rounded-md border border-white/10 bg-black/35">
                    <div className="flex items-center gap-2 border-b border-white/10 bg-black/35 px-4 py-2">
                      <AlertTriangle className="h-4 w-4 text-red-400" />
                      <div className="font-mono text-[11px] tracking-wide text-white/70">
                        DIAGNOSTICS
                      </div>
                      <div className="ml-auto font-mono text-[11px] text-white/40">
                        code={errorDetails.status}
                      </div>
                    </div>

                    <div className="px-4 py-3">
                      <div className="font-mono text-[12px] leading-relaxed text-white/65">
                        <span className="text-white/35">message:</span>{" "}
                        {errorDetails.message || "Unknown error"}
                      </div>
                    </div>
                  </div>

                  {isDevelopment && errorDetails.stack && (
                    <details className="rounded-md border border-white/10 bg-black/35">
                      <summary className="cursor-pointer border-b border-white/10 bg-black/35 px-4 py-2 font-mono text-[11px] tracking-wide text-white/65 select-none hover:text-white">
                        STACK TRACE (DEV)
                      </summary>
                      <div className="px-4 py-3">
                        <pre className="max-h-64 overflow-auto font-mono text-[11px] leading-relaxed whitespace-pre-wrap text-white/50">
                          {errorDetails.stack}
                        </pre>
                      </div>
                    </details>
                  )}

                  <div className="grid gap-3 sm:grid-cols-3">
                    <Button onClick={handleGoBack} variant="pcievoOutline">
                      <ArrowLeft className="h-4 w-4" />
                      Go Back
                    </Button>

                    <Button onClick={handleRefresh} variant="pcievoOutline">
                      <RefreshCcw className="h-4 w-4" />
                      Refresh
                    </Button>

                    <Link to="/" className="w-full">
                      <Button variant="pcievo" className="w-full">
                        <Home className="h-4 w-4" />
                        Go Home
                      </Button>
                    </Link>
                  </div>

                  <p className="text-center font-mono text-[11px] text-white/35">
                    If this persists,{" "}
                    <Link to="/support" className="text-red-300 hover:text-red-200 hover:underline">
                      contact support
                    </Link>
                    .
                  </p>
                </div>
              </div>

              <div className="border-t border-white/10 bg-black/25 px-6 py-3">
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-white/35">
                  <span>PCiEvolution • Custom Gaming & Workstation Systems</span>
                  <span className="text-white/25">status=degraded</span>
                </div>
              </div>
            </PanelInner>
          </Panel>

          <div className="pointer-events-none absolute -top-2 -right-2 h-10 w-10 border-t-2 border-r-2 border-red-500/35" />
        </div>
      </main>
    </div>
  );
}
