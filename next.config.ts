import type { NextConfig } from "next";

const config: NextConfig = {
  async redirects() {
    return [
      ...["1", "2", "3", "4", "5", "6", "7", "8", "9"].map((n) => ({ source: `/${n}`, destination: `/werkzeug/${n}`, permanent: false })),
      { source: "/m1", destination: "/werkzeug/m1", permanent: false },
      { source: "/timo", destination: "https://raulf-consulting.com", permanent: false },
    ];
  },
  async headers() {
    return [
      { source: "/folgen/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=86400" }] },
      { source: "/img/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=86400" }] },
      // Originaldateien für Buffer: nicht verlinkt, nicht indexieren
      { source: "/p/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] },
    ];
  },
};

export default config;
