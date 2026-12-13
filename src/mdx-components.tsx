import type { MDXComponents } from "mdx/types";

// Case study pages are styled by the `prose` wrapper in
// src/app/projects/[slug]/page.tsx, so no overrides are needed here yet.
const components: MDXComponents = {};

export function useMDXComponents(): MDXComponents {
  return components;
}
