"use client";

import * as React from "react";
import { Eye, EyeOff } from "lucide-react";
import {
  FieldPath,
  FieldValues,
  useController,
  useFormContext,
} from "react-hook-form";

import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export interface FormInputProps<
  TFieldValues extends FieldValues = FieldValues,
> extends Omit<React.ComponentProps<typeof Input>, "name"> {
  name: FieldPath<TFieldValues>;

  label?: string;

  required?: boolean;

  containerClassName?: string;

  readOnly?: boolean;

  verified?: boolean;

  leftIcon?: React.ReactNode;

  rightIcon?: React.ReactNode;

  helperText?: string;
}

export function FormInput<TFieldValues extends FieldValues = FieldValues>({
  name,
  label,
  containerClassName,
  className,
  id,
  type = "text",
  required = false,
  readOnly = false,
  verified = false,
  leftIcon,
  rightIcon,
  helperText,
  ...props
}: FormInputProps<TFieldValues>) {
  const { control } = useFormContext<TFieldValues>();

  const {
    field,
    fieldState: { error },
  } = useController({
    name,
    control,
  });

  const [showPassword, setShowPassword] = React.useState(false);

  const isPassword = type === "password";

  const inputType = isPassword ? (showPassword ? "text" : "password") : type;

  const inputId = id ?? String(name);

  return (
    <div className={cn("flex flex-col gap-1 w-full", containerClassName)}>
      {label && (
        <label htmlFor={inputId} className="text-sm font-medium text-gray-700">
          {label}

          {required && <span className="ml-1 text-red-500">*</span>}

          {readOnly && verified && (
            <span className="ml-2 text-xs font-medium text-[#1AA45D]">
              ✓ Verified
            </span>
          )}
        </label>
      )}

      <div className="relative">
        {leftIcon && (
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">
            {leftIcon}
          </span>
        )}

        <Input
          {...field}
          {...props}
          id={inputId}
          type={inputType}
          value={field.value ?? ""}
          readOnly={readOnly}
          aria-invalid={!!error}
          className={cn(
            "h-[52px] rounded-[30px] border bg-[rgba(246,248,247,0.5)] py-[15px] text-sm transition-all",

            leftIcon ? "pl-11" : "pl-4",

            isPassword || rightIcon ? "pr-12" : "pr-4",

            error ? "border-red-500" : "border-[#1AA45D]",

            readOnly &&
              verified &&
              "border-[#1AA45D] bg-[#E8F7EF] text-[#0E5A33] ring-1 ring-[#1AA45D]/30",

            readOnly && "cursor-not-allowed",

            className,
          )}
        />

        {readOnly && verified && !isPassword && !rightIcon && (
          <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[#1AA45D]">
            ✓
          </span>
        )}

        {isPassword && !readOnly && (
          <button
            type="button"
            tabIndex={-1}
            onClick={() => setShowPassword((prev) => !prev)}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500"
          >
            {showPassword ? (
              <EyeOff className="h-5 w-5" />
            ) : (
              <Eye className="h-5 w-5" />
            )}
          </button>
        )}

        {!isPassword && rightIcon && (
          <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500">
            {rightIcon}
          </span>
        )}
      </div>

      {helperText && !error && (
        <p className="text-xs text-gray-500">{helperText}</p>
      )}

      {error && <p className="text-xs text-red-500">{error.message}</p>}
    </div>
  );
}

// import React from "react";

// export default function FormInput() {
//   return <div>FormInput</div>;
// }
