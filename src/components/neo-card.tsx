import { cn } from "@/lib/utils";

type Shadow = "sm" | "md" | "lg";

const shadowStyles: Record<Shadow, string> = {
  sm: "shadow-neo-sm",
  md: "shadow-neo-md",
  lg: "shadow-neo-lg",
};

interface NeoCardProps extends React.HTMLAttributes<HTMLDivElement> {
  shadow?: Shadow;
  hoverable?: boolean;
}

export function NeoCard({
  shadow = "md",
  hoverable = false,
  className,
  children,
  ...props
}: NeoCardProps) {
  return (
    <div
      className={cn(
        "border-4 border-black bg-white p-6",
        shadowStyles[shadow],
        hoverable &&
          "hover:-translate-y-2 hover:shadow-neo-lg active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-transform",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
