import { SITE } from "@config";
import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const frontpage = defineCollection({
  loader: glob({ pattern: "*.json", base: "./src/content/frontpage" }),
  schema: () =>
    z.object({
      name: z.string().default(SITE.author),
      phone: z.string(),
      email: z.string(),
      title: z.string(),
      tags: z.array(z.string()),
      street: z.string(),
      city: z.string(),
      zip: z.string(),
      country: z.string(),
      nationality: z.string(),
    }),
});

// Texts that only the generated CV PDFs use (see scripts/generate-cv-pdfs.mjs),
// one file per language. Links are written as [text](url).
const cv = defineCollection({
  loader: glob({ pattern: "*.json", base: "./src/content/cv" }),
  schema: () =>
    z.object({
      title: z.string(),
      tags: z.array(z.string()),
      details: z.array(
        z.object({ label: z.string(), lines: z.array(z.string()) })
      ),
      about: z.array(z.string()),
      hobbies: z.object({ label: z.string(), text: z.string() }).optional(),
      signedAt: z.string(),
      labels: z.object({
        details: z.string(),
        about: z.string(),
        career: z.string(),
        buzzwords: z.string(),
        publications: z.string(),
        certifications: z.string(),
        projects: z.string(),
        today: z.string(),
        ongoing: z.string(),
        with: z.string(),
      }),
      // Terms from the other collections (roles, buzzwords, ...), by English text
      translations: z.record(z.string(), z.string()).default({}),
    }),
});

const careerItemSchema = z.object({
  from: z.iso.datetime(),
  to: z.iso.datetime().optional(),
  company: z.string(),
  role: z.string(),
  description: z.string(),
  link: z.url().optional(),
  logoUrl: z.string().optional(),
  // Shorter text for the CV PDFs, by language
  print: z.record(z.string(), z.string()).optional(),
});
const career = defineCollection({
  loader: glob({ pattern: "*.json", base: "./src/content/career" }),
  schema: () => z.array(careerItemSchema),
});

const buzzwordsSchema = z.object({
  name: z.string(),
  buzzwords: z.array(z.string()),
  // Only shown in the CV PDFs, after the other buzzwords
  printOnly: z.array(z.string()).optional(),
});

const buzzwords = defineCollection({
  loader: glob({ pattern: "*.json", base: "./src/content/buzzwords" }),
  schema: () => z.array(buzzwordsSchema),
});

const publicationSchema = z.object({
  date: z.iso.datetime().optional(),
  source: z.string().optional(),
  coauthor: z.string().optional(),
  title: z.string(),
  link: z.url().optional(),
  featured: z.boolean().optional(),
  // Translated title for the CV PDFs, by language
  print: z.record(z.string(), z.string()).optional(),
});
const publications = defineCollection({
  loader: glob({ pattern: "*.json", base: "./src/content/publications" }),
  schema: () => z.array(publicationSchema),
});

const certificationSchema = z.object({
  date: z.iso.datetime().optional(),
  source: z.string().optional(),
  title: z.string(),
  // Only shown in the CV PDFs
  printOnly: z.boolean().optional(),
});
const certifications = defineCollection({
  loader: glob({ pattern: "*.json", base: "./src/content/certifications" }),
  schema: () => z.array(certificationSchema),
});

const projectSchema = z.object({
  from: z.iso.datetime(),
  to: z.iso.datetime().optional(),
  forCompany: z.string().optional(),
  branch: z.string(),
  description: z.string(),
  roles: z.array(z.string()),
  buzzwords: z.array(z.string()),
  // Translations for the CV PDFs, by language
  print: z
    .record(
      z.string(),
      z.object({ branch: z.string(), description: z.string() })
    )
    .optional(),
});
const projects = defineCollection({
  loader: glob({ pattern: "*.json", base: "./src/content/projects" }),
  schema: () => z.array(projectSchema),
});

export const collections = {
  cv,
  frontpage,
  career,
  buzzwords,
  publications,
  certifications,
  projects,
};
