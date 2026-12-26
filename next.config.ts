import type { NextConfig } from "next";

// Development hot reload needs eval. Production does not.
const scriptSrc =
  process.env.NODE_ENV === "development"
    ? "'self' 'unsafe-inline' 'unsafe-eval'"
    : "'self' 'unsafe-inline'";

const securityHeaders = [
  // Only allow resources from this site itself, plus the form service.
  {
    key: "Content-Security-Policy",
    value: `default-src 'self'; script-src ${scriptSrc}; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self'; connect-src 'self' https://formsubmit.co; object-src 'none'; base-uri 'self'; form-action 'self' https://formsubmit.co; frame-ancestors 'none'`,
  },
  // The site cannot be shown inside another site's frame (blocks clickjacking).
  { key: "X-Frame-Options", value: "DENY" },
  // The browser must not guess file types.
  { key: "X-Content-Type-Options", value: "nosniff" },
  // Isolate this site from windows opened by other sites.
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  // Other sites cannot embed our files as resources.
  { key: "Cross-Origin-Resource-Policy", value: "same-origin" },
  // Do not send the full address to other sites.
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  // The site does not need camera, microphone or location.
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=()",
  },
  // HTTPS only when served over HTTPS (ignored on localhost).
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Do not show the framework name in response headers.
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
    ];
  },
};

export default nextConfig;
