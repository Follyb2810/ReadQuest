"use client";

import * as React from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

import { cn } from "@/lib/utils";

export type FilterOption = {
  label: string;
  value: string;
  href?: string;
};

type FilterDropdownProps = {
  value?: string;
  onChange?: (value: string) => void;
  options: FilterOption[];
  placeholder?: string;
  className?: string;
};

export default function FilterDropdown({
  value,
  onChange,
  options,
  placeholder = "Select option",
  className,
}: FilterDropdownProps) {
  const [open, setOpen] = React.useState(false);

  const selected = options.find((o) => o.value === value);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          type="button"
          className={cn(
            `
              flex
              h-12
              w-full
              items-center
              justify-between
              rounded-full
              border
              bg-background
              px-4
              text-sm
              shadow-sm
              transition
              hover:bg-muted
            `,
            className,
          )}
        >
          <span className={!selected ? "text-muted-foreground" : ""}>
            {selected?.label ?? placeholder}
          </span>

          <ChevronDown
            className={cn(
              "h-4 w-4 text-muted-foreground transition-transform",
              open && "rotate-180",
            )}
          />
        </button>
      </PopoverTrigger>

      <PopoverContent
        align="start"
        className="w-[var(--radix-popover-trigger-width)] p-2"
      >
        <div className="flex flex-col gap-1">
          {options.map((option) => {
            const active = option.value === value;

            if (option.href) {
              return (
                <Link
                  key={option.value}
                  href={option.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "rounded-md px-3 py-2 text-sm transition",
                    active ? "bg-[#ECFDF3] text-[#1AA45D]" : "hover:bg-muted",
                  )}
                >
                  {option.label}
                </Link>
              );
            }

            return (
              <button
                key={option.value}
                onClick={() => {
                  onChange?.(option.value);
                  setOpen(false);
                }}
                className={cn(
                  "rounded-md px-3 py-2 text-left text-sm transition",
                  active ? "bg-[#ECFDF3] text-[#1AA45D]" : "hover:bg-muted",
                )}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </PopoverContent>
    </Popover>
  );
}
