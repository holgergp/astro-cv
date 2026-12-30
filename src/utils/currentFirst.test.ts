import { describe, expect, test } from "vitest";
import { currentFirst } from "./currentFirst";

type Item = { name: string; to?: string };

const current = (name: string): Item => ({ name });
const finished = (name: string): Item => ({
  name,
  to: "2026-06-30T00:00:00Z",
});
const names = (items: Item[]) => items.map(item => item.name);

describe("currentFirst", () => {
  test("puts current entries before finished ones", () => {
    const items = [finished("old job"), current("new job")];

    expect(names(currentFirst(items))).toEqual(["new job", "old job"]);
  });

  test("keeps the original order within each group", () => {
    const items = [
      finished("finished 1"),
      current("current 1"),
      finished("finished 2"),
      current("current 2"),
    ];

    expect(names(currentFirst(items))).toEqual([
      "current 1",
      "current 2",
      "finished 1",
      "finished 2",
    ]);
  });

  test("does not change the original list", () => {
    const items = [finished("old job"), current("new job")];

    currentFirst(items);

    expect(names(items)).toEqual(["old job", "new job"]);
  });
});
