import { Link } from "react-router";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  to: string;
  title: string;
  description: string;
  bgColor: string;
}

export function ProjectCard({
  to,
  title,
  description,
  bgColor,
}: ProjectCardProps) {
  return (
    <Link to={to} className="block group">
      <div
        className={cn(
          "border-4 border-black p-6 shadow-neo-md",
          "group-hover:-translate-y-2 group-hover:shadow-neo-lg",
          "group-active:translate-x-[2px] group-active:translate-y-[2px] group-active:shadow-none",
          "transition-transform",
          bgColor,
        )}
      >
        <h2 className="font-neo text-2xl font-bold uppercase tracking-wide mb-2">
          {title}
        </h2>
        <p className="font-sans text-sm">{description}</p>
      </div>
    </Link>
  );
}
