import { cn } from "@shared/lib/utils";

interface PillProps {
  code: number | string;
  label?: string;
  className?: string;
}

export function Pill({ code, label = "Error", className }: PillProps) {
  return (
    <div
      className={cn(
        "group inline-flex items-center gap-2 rounded-full px-3 py-1",
        "font-mono text-[11px] tracking-wide",
        "border border-red-500/30 bg-red-500/10",
        "text-red-200",
        "shadow-[0_0_0_1px_rgba(229,57,53,0.15)]",
        "transition-all duration-200 ease-out",
        "hover:bg-red-500 hover:border-red-500",
        "hover:text-white hover:shadow-[0_0_0_1px_rgba(229,57,53,0.6),0_0_18px_rgba(229,57,53,0.35)]",

        className
      )}
    >
      <span
        className={cn(
          "h-1.5 w-1.5 rounded-full",
          "bg-red-400 shadow-[0_0_6px_rgba(229,57,53,0.8)]",
          "transition-all duration-200",
          "group-hover:bg-white group-hover:shadow-[0_0_10px_rgba(255,255,255,0.9)]"
        )}
      />

      <span className="uppercase transition-colors duration-200">
        {label}
      </span>

      <span className="text-red-300 transition-colors duration-200 group-hover:text-white">
        {code}
      </span>
    </div>
  );
}
