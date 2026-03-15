import { cn } from "@/lib/utils";

type ProgressColor = "accent" | "secondary" | "muted";

const colorStyles: Record<ProgressColor, string> = {
  accent: "bg-neo-accent",
  secondary: "bg-neo-secondary",
  muted: "bg-neo-muted",
};

interface NeoProgressProps {
  value: number;
  max?: number;
  color?: ProgressColor;
  className?: string;
}

export function NeoProgress({
  value,
  max = 100,
  color = "accent",
  className,
}: NeoProgressProps) {
  const pct = Math.min(100, Math.max(0, (value / max) * 100));

  return (
    <div
      className={cn(
        "w-full h-6 border-4 border-black bg-white shadow-neo-sm",
        className,
      )}
    >
      <div
        className={cn("h-full transition-all duration-500", colorStyles[color])}
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}
