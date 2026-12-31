import { type NextConfig } from "next";

const SECURITY_HEADERS = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
];

const config: NextConfig = {
  poweredByHeader: false,
  // Vercel builds every branch but main as a preview
  env: { SITE_PREFIX: process.env.VERCEL_ENV === "preview" ? "dev-" : "" },
  agentRules: false,
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "*.public.blob.vercel-storage.com" },
      { protocol: "https", hostname: "files.stripe.com" },
    ],
  },

  experimental: { agentUpgrade: false },

  headers: async () => [{ source: "/(.*)", headers: SECURITY_HEADERS }],

  redirects: async () => [
    { source: "/membership", destination: "/join", permanent: true },
    { source: "/about", destination: "/team", permanent: true },
    { source: "/policies/:file", destination: "/pdfs/:file", permanent: true },
  ],
};

export default config;
