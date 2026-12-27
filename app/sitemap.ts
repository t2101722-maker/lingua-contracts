import type { MetadataRoute } from "next";
import { locales } from "@/lib/i18n";

const BASE = "https://lingua-contracts.vercel.app";
const PUBLIC_PATHS = ["", "/builder", "/invoices", "/privacy", "/terms", "/security"];

export default function sitemap(): MetadataRoute.Sitemap {
  return locales.flatMap((locale) =>
    PUBLIC_PATHS.map((path) => ({
      url: `${BASE}/${locale}${path}`,
      lastModified: new Date(),
    }))
  );
}
