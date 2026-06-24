"use client";

import { Loader2 } from "lucide-react";

import { cn } from "@/lib/utils";

type LoadingProps = {
  text?: string;
  className?: string;
  fullScreen?: boolean;
  size?: "sm" | "md" | "lg";
};

const sizeClasses = {
  sm: "h-5 w-5",
  md: "h-8 w-8",
  lg: "h-12 w-12",
};

const textSizes = {
  sm: "text-sm",
  md: "text-base",
  lg: "text-lg",
};

export default function LoadingSpinner({
  text = "Loading...",
  className,
  fullScreen = false,
  size = "md",
}: LoadingProps) {
  return (
    <div
      className={cn(
        `
          flex
          items-center
          justify-center
        `,
        fullScreen ? "min-h-screen w-full" : "w-full py-20",
        className,
      )}
    >
      <div
        className="
          flex
          flex-col
          items-center
          gap-4
        "
      >
        <Loader2
          className={cn(
            `
              animate-spin
              text-[#1AA45D]
            `,
            sizeClasses[size],
          )}
        />

        {text && (
          <p
            className={cn(
              `
                font-jakarta
                text-[#808080]
              `,
              textSizes[size],
            )}
          >
            {text}
          </p>
        )}
      </div>
    </div>
  );
}
