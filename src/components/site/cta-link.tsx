import type * as React from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "cn";

import { Button } from "@/components/ui/button";

type CtaVariant = "red" | "line" | "black";
type CtaSurface = "light" | "dark";

const variantStyles: Record<CtaVariant, string> = {
  red: "border-transparent bg-primary text-primary-foreground hover:bg-primary/90 focus-visible:border-transparent",
  line: "border-border-strong bg-transparent text-foreground hover:bg-foreground/10 focus-visible:border-border-strong",
  black:
    "border-transparent bg-background text-foreground hover:bg-background/85 focus-visible:border-transparent",
};

const surfaceFocusStyles: Record<CtaSurface, string> = {
  light:
    "focus-visible:ring-0 focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-secondary-foreground",
  dark: "focus-visible:ring-0 focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-foreground",
};

export interface CtaLinkProps
  extends Omit<React.ComponentPropsWithoutRef<"a">, "children"> {
  href: string;
  children: React.ReactNode;
  variant?: CtaVariant;
  surface?: CtaSurface;
  hideArrow?: boolean;
  arrowClassName?: string;
}

export function CtaLink({
  href,
  children,
  variant = "red",
  surface = "dark",
  hideArrow = false,
  arrowClassName,
  className,
  ...anchorProps
}: CtaLinkProps) {
  return (
    <Button
      size="cta"
      variant="default"
      nativeButton={false}
      render={<a href={href} {...anchorProps} />}
      className={cn(
        hideArrow ? "justify-center px-6" : "justify-between",
        variantStyles[variant],
        surfaceFocusStyles[surface],
        className
      )}
    >
      <span>{children}</span>
      {!hideArrow && (
        <span
          aria-hidden="true"
          data-slot="cta-arrow"
          className={cn(
            "inline-flex size-[38px] shrink-0 items-center justify-center rounded-full bg-secondary text-primary",
            arrowClassName
          )}
        >
          <ArrowRight className="size-3.5" strokeWidth={2.25} />
        </span>
      )}
    </Button>
  );
}
