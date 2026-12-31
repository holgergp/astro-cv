import { describe, expect, test } from "vitest";
import { parseLinks } from "./parseLinks";

describe("parseLinks", () => {
  test("returns plain text unchanged", () => {
    expect(parseLinks("Clean Code (TDD)")).toEqual([
      { text: "Clean Code (TDD)" },
    ]);
  });

  test("splits text around links", () => {
    expect(parseLinks("Engineer @[Dash0](https://dash0.com): Tooling")).toEqual(
      [
        { text: "Engineer @" },
        { text: "Dash0", href: "https://dash0.com" },
        { text: ": Tooling" },
      ]
    );
  });

  test("keeps parentheses around a link", () => {
    expect(parseLinks("Podcast ([a.fm](https://a.fm))")).toEqual([
      { text: "Podcast (" },
      { text: "a.fm", href: "https://a.fm" },
      { text: ")" },
    ]);
  });
});
