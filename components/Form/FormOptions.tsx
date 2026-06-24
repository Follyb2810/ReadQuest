"use client";

import * as React from "react";
import {
  FieldPath,
  FieldValues,
  useController,
  useFormContext,
} from "react-hook-form";

import { cn } from "@/lib/utils";

export interface Option {
  label: string;
  value: string;
}

export interface FormOptionsProps<
  TFieldValues extends FieldValues = FieldValues,
> {
  name: FieldPath<TFieldValues>;

  label?: string;

  options: Option[];

  type: "radio" | "checkbox";

  required?: boolean;

  disabled?: boolean;

  containerClassName?: string;

  optionsContainerClassName?: string;

  optionClassName?: string;

  labelClassName?: string;

  activeClassName?: string;

  inactiveClassName?: string;

  helperText?: string;
}

export function FormOptions<TFieldValues extends FieldValues = FieldValues>({
  name,
  label,
  options,
  type,
  required = false,
  disabled = false,
  containerClassName,
  optionsContainerClassName,
  optionClassName,
  labelClassName,
  helperText,
  activeClassName = "border-[#1AA45D] bg-[#1AA45D]",
  inactiveClassName = "border-[#AAAAAA] bg-white",
}: FormOptionsProps<TFieldValues>) {
  const { control } = useFormContext<TFieldValues>();

  const {
    field,
    fieldState: { error },
  } = useController({
    name,
    control,
  });

  const values: string[] = Array.isArray(field.value) ? field.value : [];

  return (
    <div className={cn("flex flex-col gap-1", containerClassName)}>
      {label && (
        <label
          className={cn(
            "font-jakarta font-medium text-sm leading-5 text-[#363636]",
            labelClassName,
          )}
        >
          {label}

          {required && <span className="ml-1 text-red-500">*</span>}
        </label>
      )}

      <div
        className={cn(
          "flex items-center gap-10 min-h-[52px] flex-wrap",
          optionsContainerClassName,
        )}
      >
        {options.map((option) => {
          const checked =
            type === "radio"
              ? field.value === option.value
              : values.includes(option.value);

          const handleClick = () => {
            if (disabled) return;

            if (type === "radio") {
              field.onChange(option.value);

              return;
            }

            if (checked) {
              field.onChange(values.filter((v) => v !== option.value));
            } else {
              field.onChange([...values, option.value]);
            }
          };

          return (
            <label
              key={option.value}
              className={cn(
                "flex cursor-pointer items-center gap-2",
                disabled && "cursor-not-allowed opacity-60",
                optionClassName,
              )}
            >
              <span className="font-jakarta text-base leading-[22px] tracking-[-0.01em] text-[#151412]">
                {option.label}
              </span>

              <button
                type="button"
                disabled={disabled}
                onClick={handleClick}
                className={cn(
                  "flex items-center justify-center border transition-all",

                  type === "radio" ? "h-4 w-4 rounded-full" : "h-4 w-4 rounded",

                  checked ? activeClassName : inactiveClassName,
                )}
              >
                {checked && (
                  <div
                    className={cn(
                      "bg-white",

                      type === "radio"
                        ? "h-2 w-2 rounded-full"
                        : "h-2 w-2 rounded-sm",
                    )}
                  />
                )}
              </button>
            </label>
          );
        })}
      </div>

      {helperText && !error && (
        <p className="text-xs text-gray-500">{helperText}</p>
      )}

      {error && <p className="text-sm text-red-500">{error.message}</p>}
    </div>
  );
}
