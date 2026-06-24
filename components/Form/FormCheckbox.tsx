"use client";

import * as React from "react";
import {
  FieldPath,
  FieldValues,
  useController,
  useFormContext,
} from "react-hook-form";

import { Checkbox } from "@/components/ui/checkbox";
import { cn } from "@/lib/utils";

export interface FormCheckboxProps<
  TFieldValues extends FieldValues = FieldValues,
> {
  name: FieldPath<TFieldValues>;

  label: React.ReactNode;

  description?: React.ReactNode;

  required?: boolean;

  disabled?: boolean;

  className?: string;

  checkboxClassName?: string;

  labelClassName?: string;
}

export function FormCheckbox<TFieldValues extends FieldValues = FieldValues>({
  name,
  label,
  description,
  required = false,
  disabled = false,
  className,
  checkboxClassName,
  labelClassName,
}: FormCheckboxProps<TFieldValues>) {
  const { control } = useFormContext<TFieldValues>();

  const {
    field,
    fieldState: { error },
  } = useController({
    name,
    control,
  });

  return (
    <div className={cn("flex flex-col gap-1", className)}>
      <label
        className={cn(
          "flex cursor-pointer items-start gap-3",
          disabled && "cursor-not-allowed opacity-60",
        )}
      >
        <Checkbox
          checked={!!field.value}
          disabled={disabled}
          onCheckedChange={(checked) => field.onChange(!!checked)}
          onBlur={field.onBlur}
          className={cn(
            "mt-0.5 border-[#1AA45D] data-[state=checked]:bg-[#1AA45D] data-[state=checked]:border-[#1AA45D]",
            checkboxClassName,
          )}
        />

        <div className="flex flex-col">
          <span className={cn("text-sm text-[#151412]", labelClassName)}>
            {label}

            {required && <span className="ml-1 text-red-500">*</span>}
          </span>

          {description && (
            <span className="text-xs text-muted-foreground">{description}</span>
          )}
        </div>
      </label>

      {error && <p className="text-xs text-red-500">{error.message}</p>}
    </div>
  );
}
