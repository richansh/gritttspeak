type RingTimerProps = {
  /** Seconds remaining. */
  remaining: number;
  /** Total seconds for this phase. */
  total: number;
  label: string;
  urgent?: boolean;
};

function format(seconds: number) {
  const m = Math.floor(Math.max(seconds, 0) / 60);
  const s = Math.max(seconds, 0) % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

export function RingTimer({ remaining, total, label, urgent = false }: RingTimerProps) {
  const radius = 88;
  const circumference = 2 * Math.PI * radius;
  const progress = total > 0 ? Math.max(0, Math.min(1, remaining / total)) : 0;

  return (
    <div className="relative mx-auto aspect-square w-[min(72vw,15rem)]">
      <svg viewBox="0 0 200 200" className="h-full w-full -rotate-90">
        <circle
          cx="100"
          cy="100"
          r={radius}
          fill="none"
          strokeWidth="8"
          className="stroke-border"
        />
        <circle
          cx="100"
          cy="100"
          r={radius}
          fill="none"
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={circumference * (1 - progress)}
          className={urgent ? "stroke-warn" : "stroke-primary"}
          style={{ transition: "stroke-dashoffset 0.4s linear" }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-1">
        <span
          className={`timer-numerals text-5xl font-medium ${urgent ? "text-warn" : "text-foreground"}`}
        >
          {format(remaining)}
        </span>
        <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{label}</span>
      </div>
    </div>
  );
}
