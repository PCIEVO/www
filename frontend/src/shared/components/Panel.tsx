import * as React from "react";
import { cn } from "@shared/lib/utils";

export function Panel({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("pcievo-panel", className)} {...props} />;
}

export function PanelInner({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("pcievo-panel-inner", className)} {...props} />;
}

export function HeaderStrip({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("pcievo-header-strip px-6 py-4", className)} {...props} />;
}

export function Rail({ className }: { className?: string }) {
  return <div className={cn("pcievo-rail absolute left-0 top-6 h-[calc(100%-3rem)]", className)} />;
}

export function Divider({ className }: { className?: string }) {
  return <div className={cn("pcievo-divider", className)} />;
}

export function Chip({ className, ...props }: React.HTMLAttributes<HTMLSpanElement>) {
  return <span className={cn("pcievo-chip inline-flex items-center px-2 py-0.5 text-xs", className)} {...props} />;
}

export function Kbd({ className, ...props }: React.HTMLAttributes<HTMLSpanElement>) {
  return <span className={cn("pcievo-kbd inline-flex items-center px-2 py-1", className)} {...props} />;
}
