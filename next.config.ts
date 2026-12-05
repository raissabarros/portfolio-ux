import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/cases-2",
        destination: "/cases",
        permanent: true,
      },
    ];
  },
  /*
   * The dev server allows `localhost` and whatever hostname it was started with,
   * but not the loopback addresses. Opening the dev server on 127.0.0.1 without
   * these entries gets its client chunks and HMR socket blocked as cross-origin,
   * and the page then renders server-side and never hydrates — which looks like
   * scroll-linked animation being broken rather than like a blocked request.
   *
   * Development only; this has no effect on a production build.
   */
  allowedDevOrigins: ["127.0.0.1", "::1"],
};

export default nextConfig;
