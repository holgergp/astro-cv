// Renders src/print/cv.astro to public/cv/CV_HGP_<LANG>.pdf, one PDF per file in
// src/content/cv/. The print route is only added here, so the website build does
// not contain it.
import { rm } from "node:fs/promises";
import { resolve, join } from "node:path";
import { chromium } from "@playwright/test";
import { build } from "astro";

const ORIGIN = "http://cv.invalid";

// Inside the repo: Astro moves files here with rename(), which fails across
// filesystems (e.g. a tmpfs /tmp)
const outDir = resolve(".astro/cv-pdf");
const langs = [];
let browser;

try {
  await build({
    outDir,
    logLevel: "warn",
    integrations: [
      {
        name: "cv-print-route",
        hooks: {
          "astro:config:setup": ({ injectRoute }) =>
            injectRoute({
              pattern: "/print/[lang]",
              entrypoint: "./src/print/cv.astro",
            }),
          "astro:build:done": ({ pages }) => {
            for (const { pathname } of pages) {
              const lang = pathname.match(/^print\/([^/]+)/)?.[1];
              if (lang) langs.push(lang);
            }
          },
        },
      },
    ],
  });
  if (langs.length === 0) throw new Error("The build has no print pages");

  browser = await chromium.launch();
  const page = await browser.newPage();
  // Serve the build from disk instead of starting a server
  await page.route("**/*", route => {
    const { pathname } = new URL(route.request().url());
    const file = pathname.endsWith("/") ? `${pathname}index.html` : pathname;
    return route.fulfill({ path: join(outDir, decodeURIComponent(file)) });
  });

  for (const lang of langs) {
    await page.goto(`${ORIGIN}/print/${lang}/`, { waitUntil: "networkidle" });
    const path = `public/cv/CV_HGP_${lang.toUpperCase()}.pdf`;
    await page.pdf({ path, preferCSSPageSize: true, tagged: true });
    console.log(`Wrote ${path}`);
  }
} finally {
  await browser?.close();
  await rm(outDir, { recursive: true, force: true });
}
