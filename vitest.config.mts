/// <reference types="vitest/config" />
import { getViteConfig } from "astro/config";

export default getViteConfig({
  test: {
    // The Playwright tests live in tests/ and run with `npm run test:e2e`
    include: ["src/**/*.test.ts"],
  },
});
