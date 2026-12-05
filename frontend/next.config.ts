import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const nextConfig: NextConfig = {
  // Add remote image hosts here when the backend serves uploads, e.g.
  // images: { remotePatterns: [{ protocol: "https", hostname: "cdn.example.org" }] },
};

export default withNextIntl(nextConfig);
