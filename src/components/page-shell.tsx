import { Link } from "react-router";
import { cn } from "@/lib/utils";

interface PageShellProps {
  title: string;
  bgColor?: string;
  bgPattern?: string;
  children: React.ReactNode;
}

export function PageShell({
  title,
  bgColor = "bg-neo-background",
  bgPattern = "bg-grid-neo",
  children,
}: PageShellProps) {
  return (
    <div className={cn("min-h-screen", bgColor, bgPattern)}>
      <header className="flex items-center gap-4 p-6">
        <Link
          to="/"
          className={cn(
            "font-neo font-bold uppercase text-sm tracking-wide",
            "border-4 border-black bg-white px-4 py-2 shadow-neo-sm",
            "hover:-translate-y-1 hover:shadow-neo-md",
            "active:translate-x-[2px] active:translate-y-[2px] active:shadow-none",
            "transition-transform",
          )}
        >
          &larr; BACK
        </Link>
        <h1 className="font-neo text-3xl font-bold uppercase tracking-wide md:text-4xl">
          {title}
        </h1>
      </header>
      <main className="p-6 pt-0">{children}</main>
    </div>
  );
}
