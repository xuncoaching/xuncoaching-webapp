import * as React from "react";
import { cn } from "cn";

export interface SectionHeadingProps {
  phrases: readonly string[];
  description?: React.ReactNode;
  joinWithSpace?: boolean;
  className?: string;
}

export function SectionHeading({
  phrases,
  description,
  joinWithSpace = false,
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "mb-9 flex flex-wrap items-end justify-between gap-x-10 gap-y-3 max-[640px]:mb-6 max-[640px]:flex-col max-[640px]:items-start",
        className
      )}
    >
      <h2 className="font-heading text-[clamp(38px,5vw,64px)] leading-[1.25] font-bold text-foreground">
        {phrases.map((phrase, index) => (
          <React.Fragment key={`${phrase}-${index}`}>
            {index > 0 ? joinWithSpace ? " " : <wbr /> : null}
            <span className="inline-block whitespace-nowrap">{phrase}</span>
          </React.Fragment>
        ))}
      </h2>

      {description ? (
        <p className="mb-2.5 max-w-[320px] text-[17px] leading-[1.7] text-muted-foreground max-[640px]:mb-0 max-[640px]:w-full max-[640px]:max-w-none">
          {description}
        </p>
      ) : null}
    </div>
  );
}
