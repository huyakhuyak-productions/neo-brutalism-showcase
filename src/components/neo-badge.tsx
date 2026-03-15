import { cn } from "@/lib/utils";

type BadgeColor = "accent" | "secondary" | "muted" | "default";

const colorStyles: Record<BadgeColor, string> = {
  accent: "bg-neo-accent",
  secondary: "bg-neo-secondary",
  muted: "bg-neo-muted",
  default: "bg-white",
};

interface NeoBadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  color?: BadgeColor;
}

export function NeoBadge({
  color = "default",
  className,
  children,
  ...props
}: NeoBadgeProps) {
  return (
    <span
      className={cn(
        "inline-block border-3 border-black px-2.5 py-0.5",
        "font-neo text-xs font-bold uppercase tracking-wide",
        "shadow-[3px_3px_0_0_#000]",
        colorStyles[color],
        className,
      )}
      {...props}
    >
      {children}
    </span>
  );
}
