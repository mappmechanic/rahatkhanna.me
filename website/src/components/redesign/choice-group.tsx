"use client";

import { useRef, type KeyboardEvent } from "react";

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
  className,
}: {
  label: string;
  value: T;
  options: ChoiceOption<T>[];
  onChange: (value: T) => void;
  labelledBy?: string;
  className?: string;
}) {
  const refs = useRef<Array<HTMLButtonElement | null>>([]);
  const index = Math.max(
    0,
    options.findIndex((option) => option.value === value),
  );

  const move = (nextIndex: number) => {
    const option = options[nextIndex];
    if (!option) return;
    onChange(option.value);
    requestAnimationFrame(() => {
      refs.current[nextIndex]?.focus();
    });
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const focusedIndex = refs.current.findIndex((node) => node === document.activeElement);
    const currentIndex = focusedIndex >= 0 ? focusedIndex : index;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      event.preventDefault();
      move((currentIndex + 1) % options.length);
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      event.preventDefault();
      move((currentIndex - 1 + options.length) % options.length);
    } else if (event.key === "Home") {
      event.preventDefault();
      move(0);
    } else if (event.key === "End") {
      event.preventDefault();
      move(options.length - 1);
    }
  };

  return (
    <div
      role="radiogroup"
      aria-label={labelledBy ? undefined : label}
      aria-labelledby={labelledBy}
      onKeyDown={onKeyDown}
      className={cn("flex flex-wrap gap-2", className)}
    >
      {options.map((option, optionIndex) => {
        const selected = option.value === value;
        return (
          <button
            key={option.value}
            ref={(node) => {
              refs.current[optionIndex] = node;
            }}
            type="button"
            role="radio"
            aria-checked={selected}
            tabIndex={selected ? 0 : -1}
            onClick={() => onChange(option.value)}
            className={cn(
              "inline-flex min-h-11 min-w-11 items-center justify-center rounded-md border px-3 py-2 text-sm font-medium transition motion-reduce:transition-none",
              "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-space-signal",
              selected
                ? "border-space-signal bg-space-signal text-slate-950 shadow-signal"
                : "border-space-line bg-space-panel/80 text-slate-100 hover:border-space-signal hover:bg-space-signal/10 hover:text-white",
            )}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
