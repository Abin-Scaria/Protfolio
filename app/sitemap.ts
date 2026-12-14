import type { MetadataRoute } from "next";
import { base, paths } from "./site";

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map(path => ({ url: base + path }));
}
