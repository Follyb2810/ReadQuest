"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";

interface SeeAllButtonProps {
  onClick?: () => void;
  href?: string;
}

export default function SeeAllButton({ onClick, href }: SeeAllButtonProps) {
  const className =
    "gap-1 text-green-600 hover:bg-green-50 hover:text-green-700";

  const content = (
    <>
      See all
      <ArrowRight className="h-4 w-4" />
    </>
  );

  if (href) {
    return (
      <Button asChild variant="ghost" size="sm" className={className}>
        <Link href={href}>{content}</Link>
      </Button>
    );
  }

  return (
    <Button variant="ghost" size="sm" onClick={onClick} className={className}>
      {content}
    </Button>
  );
}
