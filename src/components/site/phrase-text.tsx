import * as React from "react";

export interface PhraseTextProps {
  phrases: readonly string[];
}

export function PhraseText({ phrases }: PhraseTextProps) {
  return (
    <>
      {phrases.map((phrase, index) => (
        <React.Fragment key={`${phrase}-${index}`}>
          {index > 0 ? " " : null}
          <span className="inline-block whitespace-nowrap">{phrase}</span>
        </React.Fragment>
      ))}
    </>
  );
}
