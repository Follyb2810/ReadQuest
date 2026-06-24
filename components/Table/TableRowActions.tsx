"use client";

import { MoreHorizontal, LucideIcon } from "lucide-react";

import { Button } from "@/components/ui/button";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";

export type TableAction = {
  label: string;
  icon?: LucideIcon;
  onClick: () => void;
  disabled?: boolean;
  destructive?: boolean;
  separatorBefore?: boolean;
};

type TableRowActionsProps = {
  actions: TableAction[];
};

export default function TableRowActions({ actions }: TableRowActionsProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon">
          <MoreHorizontal className="h-5 w-5" />
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="w-56">
        {actions.map((action, index) => {
          const Icon = action.icon;

          return (
            <div key={`${action.label}-${index}`}>
              {action.separatorBefore && <DropdownMenuSeparator />}

              <DropdownMenuItem
                disabled={action.disabled}
                onClick={action.onClick}
                className={
                  action.destructive ? "text-red-600 focus:text-red-600" : ""
                }
              >
                {Icon && <Icon className="mr-2 h-4 w-4" />}
                {action.label}
              </DropdownMenuItem>
            </div>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
