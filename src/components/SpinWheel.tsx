import { Sparkles } from "lucide-react";

/**
 * Glassy, segmented spin dial. Purely presentational — the parent owns picking.
 */
export function SpinWheel({
  spinning,
  onSpin,
  disabled,
}: {
  spinning: boolean;
  onSpin: () => void;
  disabled?: boolean;
}) {
  const segments = 12;

  return (
    <div className="group relative mx-auto aspect-square w-[min(72vw,18rem)]">
      {/* halo */}
      <div className="pointer-events-none absolute -inset-5 rounded-full bg-accent/15 blur-3xl transition-colors group-hover:bg-primary/20" />
      <div className="pointer-events-none absolute -inset-2 rounded-full border border-primary/10" />

      {/* rotating glass dial */}
      <div
        className={`glass-dial absolute inset-0 overflow-hidden rounded-full shadow-[inset_0_0_36px_color-mix(in_oklab,var(--primary)_10%,transparent)] ${spinning ? "dial-spin" : "dial-drift"}`}
      >
        <svg viewBox="0 0 200 200" className="h-full w-full opacity-70">
          {Array.from({ length: segments }).map((_, index) => {
            const angle = (index / segments) * 2 * Math.PI;
            const x1 = +(100 + Math.cos(angle) * 62).toFixed(3);
            const y1 = +(100 + Math.sin(angle) * 62).toFixed(3);
            const x2 = +(100 + Math.cos(angle) * 96).toFixed(3);
            const y2 = +(100 + Math.sin(angle) * 96).toFixed(3);
            return (
              <line
                key={index}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                strokeWidth={index % 3 === 0 ? 2 : 1}
                className={index % 3 === 0 ? "stroke-primary/70" : "stroke-primary/25"}
                strokeLinecap="round"
              />
            );
          })}
          <circle cx="100" cy="100" r="96" fill="none" strokeWidth="1" className="stroke-primary/30" />
          <circle cx="100" cy="100" r="62" fill="none" strokeWidth="1" className="stroke-primary/20" />
        </svg>
      </div>

      {/* pointer */}
      <div className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1">
        <div className="size-3 rotate-45 rounded-[2px] bg-primary shadow-[0_0_16px_var(--primary)]" />
      </div>

      {/* hub button */}
      <button
        type="button"
        onClick={onSpin}
        disabled={disabled || spinning}
        className="glass absolute inset-[22%] flex flex-col items-center justify-center rounded-full text-center transition-transform duration-200 active:scale-95 disabled:opacity-80"
      >
        {spinning ? (
          <Sparkles className="spin-slow size-9 text-primary" />
        ) : (
          <>
            <span className="font-display text-4xl font-semibold text-foreground">
              Spin
            </span>
            <span className="mt-1 text-[0.65rem] uppercase tracking-[0.18em] text-muted-foreground">
              find your prompt
            </span>
          </>
        )}
      </button>
    </div>
  );
}
