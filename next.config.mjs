/** @type {import('next').NextConfig} */
const nextConfig = {
  // Enable .mdx as valid page extensions (used by @next/mdx)
  pageExtensions: ["js", "jsx", "ts", "tsx", "md", "mdx"],

  images: {
    minimumCacheTTL: 2678400, // 31 days
    remotePatterns: [
      { protocol: "https", hostname: "**" },
    ],
  },


  

  poweredByHeader: false,

  // Basic security headers on every response.
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};



export default nextConfig;
