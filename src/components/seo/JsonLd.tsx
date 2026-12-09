import React from "react";

interface JsonLdProps {
  id?: string;
  data: Record<string, unknown>;
}

/**
 * Server-rendered JSON-LD script block with `<` escaped to `\u003c`
 * to prevent closing the surrounding script tag.
 */
export function JsonLd({ id, data }: JsonLdProps) {
  const serialized = JSON.stringify(data).replace(/</g, "\\u003c");
  return (
    <script
      id={id}
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serialized }}
    />
  );
}
