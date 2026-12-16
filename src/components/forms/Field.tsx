import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface Props {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  hint?: string;
  children: ReactNode;
}

export const inputClass =
  "w-full rounded-md border border-forest/15 bg-white px-4 py-3.5 text-base text-ink placeholder:text-muted/70 outline-none transition-[border-color,box-shadow] focus:border-earth focus:ring-4 focus:ring-earth/15 aria-[invalid=true]:border-red-700/60";

export function Field({ id, label, required, error, hint, children }: Props) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 flex items-baseline justify-between gap-2 text-sm font-medium text-forest">
        <span>
          {label}
          {required ? <span className="text-earth" aria-hidden="true"> *</span> : <span className="font-normal text-muted"> (optional)</span>}
        </span>
      </label>
      {children}
      {hint && !error && <p id={`${id}-hint`} className="mt-2 text-sm text-muted">{hint}</p>}
      <p id={`${id}-error`} role={error ? "alert" : undefined} className={cn("text-sm text-red-800", error ? "mt-2" : "sr-only")}>
        {error ?? ""}
      </p>
    </div>
  );
}
