import { cn } from "@/lib/utils";

interface NeoCheckboxProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
  className?: string;
}

export function NeoCheckbox({
  checked,
  onChange,
  label,
  className,
}: NeoCheckboxProps) {
  return (
    <label
      className={cn("flex items-center gap-3 cursor-pointer group", className)}
    >
      <button
        type="button"
        role="checkbox"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={cn(
          "size-7 border-4 border-black flex items-center justify-center",
          "shadow-[3px_3px_0_0_#000] transition-all",
          "active:shadow-none active:translate-x-[2px] active:translate-y-[2px]",
          checked ? "bg-neo-accent" : "bg-white",
        )}
      >
        {checked && (
          <svg
            viewBox="0 0 12 12"
            className="size-4"
            fill="none"
            stroke="black"
            strokeWidth={3}
          >
            <path d="M2 6l3 3 5-5" />
          </svg>
        )}
      </button>
      {label && (
        <span
          className={cn(
            "font-sans text-base font-medium select-none",
            checked && "line-through opacity-60",
          )}
        >
          {label}
        </span>
      )}
    </label>
  );
}
