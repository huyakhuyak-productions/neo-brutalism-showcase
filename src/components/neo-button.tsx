import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "muted" | "ghost";
type Size = "sm" | "md" | "lg";

const variantStyles: Record<Variant, string> = {
  primary: "bg-neo-accent text-black",
  secondary: "bg-neo-secondary text-black",
  muted: "bg-neo-muted text-black",
  ghost: "bg-transparent text-black",
};

const sizeStyles: Record<Size, string> = {
  sm: "px-3 py-1.5 text-sm",
  md: "px-5 py-2.5 text-base",
  lg: "px-7 py-3.5 text-lg",
};

interface NeoButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  pulse?: boolean;
}

export function NeoButton({
  variant = "primary",
  size = "md",
  pulse = false,
  className,
  children,
  ...props
}: NeoButtonProps) {
  return (
    <button
      className={cn(
        "font-neo font-bold uppercase tracking-wide",
        "border-4 border-black shadow-neo-sm",
        "hover:-translate-y-1 hover:shadow-neo-md",
        "active:translate-x-[2px] active:translate-y-[2px] active:shadow-none",
        "transition-transform cursor-pointer",
        variantStyles[variant],
        sizeStyles[size],
        pulse && "animate-neo-pulse",
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}
