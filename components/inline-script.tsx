"use client";

// Renders a script that runs only from the server HTML. On the client it is
// `text/plain`, so React does not warn about rendering a <script> tag.
export function InlineScript({ html }: { html: string }) {
  return (
    <script
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
