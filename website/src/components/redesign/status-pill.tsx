import { cn } from "@/lib/utils";

const tones = {
  signal: "border-space-signal/40 bg-space-signal/10 text-sky-100",
  ember: "border-space-ember/40 bg-space-ember/10 text-space-ember",
  mint: "border-space-mint/40 bg-space-mint/10 text-space-mint",
  muted: "border-space-line/40 bg-space-panel/80 text-slate-200",
} as const;

export function StatusPill({
  children,
  tone = "signal",
  className,
}: {
  children: string;
  tone?: keyof typeof tones;
  className?: string;
}) {
  return (
    <span className={cn("inline-flex rounded-full border px-3 py-1 text-xs font-medium", tones[tone], className)}>
      {children}
    </span>
  );
}
