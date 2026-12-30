/**
 * Puts current entries (no end date) before finished ones. The sort is stable,
 * so each group keeps the order of the JSON file.
 */
export const currentFirst = <T extends { to?: string }>(items: T[]): T[] =>
  [...items].sort((a, b) => Number(Boolean(a.to)) - Number(Boolean(b.to)));
