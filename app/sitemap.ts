import type { MetadataRoute } from "next";
import { stand } from "@/lib/inhalte";

export const revalidate = 3600;

export default function sitemap(): MetadataRoute.Sitemap {
  const s = stand();
  return [
    { url: "https://fiogruendet.de", changeFrequency: "daily", priority: 1 },
    ...s.werkzeuge.filter((w) => w.offen).map((w) => ({ url: `https://fiogruendet.de/werkzeug/${w.id}`, changeFrequency: "weekly" as const, priority: 0.8 })),
  ];
}
