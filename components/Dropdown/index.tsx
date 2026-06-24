import { type ReactNode } from "react";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import { MoreHorizontal } from "lucide-react";
export interface DropdownProps {
  children?: ReactNode;
  content: ReactNode;
  className?: string;
  align?: "start" | "center" | "end";
}
export default function Dropdown({
  children,
  content,
  className,
  align = "end",
}: DropdownProps) {
  return (
    <DropdownMenu>
      {" "}
      <DropdownMenuTrigger asChild>
        {" "}
        {children ? (
          children
        ) : (
          <button className="bg-none border-none outline-none cursor-pointer">
            {" "}
            <MoreHorizontal />{" "}
          </button>
        )}{" "}
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align={align}
        className={cn(
          "min-w-41.25 bg-white shadow-[0px_7.5px_16px_rgba(171,180,189,0.23)] rounded border border-[#EAF5FB]",
          className,
        )}
      >
        {" "}
        {content}{" "}
      </DropdownMenuContent>{" "}
    </DropdownMenu>
  );
}
