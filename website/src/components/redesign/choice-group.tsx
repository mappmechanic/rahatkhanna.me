"use client";

import { cn } from "@/lib/utils";

type ChoiceOption<T extends string> = {
  value: T;
  label: string;
};

export function ChoiceGroup<T extends string>({
  label,
  value,
  options,
  onChange,
  labelledBy,
}: {
  label: string;
  value: T;
  options: ChoiceOption<T>[];
  onChange: (value: T) => void;
  labelledBy?: string;
}) {
  return (
    <div
      role="group"
      aria-label={labelledBy ? undefined : label}
      aria-labelledby={labelledBy}
      className="flex flex-wrap gap-2"
    >
      {options.map((option) => {
        const selected = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={selected}
            onClick={() => onChange(option.value)}
            className={cn(
              "rounded-md border px-3 py-2 text-sm font-medium transition",
              "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-space-signal",
              selected
                ? "border-space-signal bg-space-signal text-slate-950"
                : "border-space-line/40 bg-space-panel/70 text-slate-200 hover:border-space-signal hover:text-white",
            )}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
