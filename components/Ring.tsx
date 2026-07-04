import { clsx } from "clsx";
import { STROKE } from "@/lib/colors";

export function Ring({
  value,
  size = 56,
  stroke = 6,
  color = "primary",
  children,
}: {
  value: number; // 0..100
  size?: number;
  stroke?: number;
  color?: string;
  children?: React.ReactNode;
}) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const off = c - (Math.min(100, Math.max(0, value)) / 100) * c;
  return (
    <div className="relative inline-grid place-items-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} strokeWidth={stroke} className="fill-none stroke-line" />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          strokeWidth={stroke}
          strokeLinecap="round"
          className={clsx("fill-none transition-[stroke-dashoffset] duration-700", STROKE[color] ?? STROKE.primary)}
          style={{ strokeDasharray: c, strokeDashoffset: off }}
        />
      </svg>
      <span className="absolute grid place-items-center text-center">{children}</span>
    </div>
  );
}
