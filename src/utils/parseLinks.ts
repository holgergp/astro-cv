export type TextPart = { text: string; href?: string };

/** Splits text at its `[text](url)` links, the only markup the CV texts use. */
export const parseLinks = (input: string): TextPart[] => {
  const parts: TextPart[] = [];
  let end = 0;
  for (const match of input.matchAll(/\[([^\]]+)\]\(([^)]+)\)/g)) {
    if (match.index > end) parts.push({ text: input.slice(end, match.index) });
    parts.push({ text: match[1], href: match[2] });
    end = match.index + match[0].length;
  }
  if (end < input.length) parts.push({ text: input.slice(end) });
  return parts;
};
