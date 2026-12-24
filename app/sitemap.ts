import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

/** Only the public pages; everything else needs a sign-in. */
export default function sitemap(): MetadataRoute.Sitemap {
  return ["/login", "/developer"].map((path) => ({ url: new URL(path, SITE_URL).href }));
}
