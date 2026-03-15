import { type Ref } from "react";
import { cn } from "@/lib/utils";

interface NeoInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  ref?: Ref<HTMLInputElement>;
}

export function NeoInput({ className, ref, ...props }: NeoInputProps) {
  return (
    <input
      ref={ref}
      className={cn(
        "w-full border-4 border-black bg-white px-4 py-2.5",
        "font-sans text-base shadow-neo-sm",
        "focus:outline-none focus:shadow-neo-md focus:-translate-y-0.5",
        "transition-all placeholder:text-gray-400",
        className,
      )}
      {...props}
    />
  );
}

interface NeoTextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {}

export function NeoTextarea({ className, ...props }: NeoTextareaProps) {
  return (
    <textarea
      className={cn(
        "w-full border-4 border-black bg-white px-4 py-2.5",
        "font-sans text-base shadow-neo-sm resize-none",
        "focus:outline-none focus:shadow-neo-md focus:-translate-y-0.5",
        "transition-all placeholder:text-gray-400",
        className,
      )}
      {...props}
    />
  );
}
