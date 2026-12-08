import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  async rewrites() {
    return [
      { source: "/", destination: "/index.html" },
      { source: "/about", destination: "/about.html" },
      { source: "/services", destination: "/services.html" },
      { source: "/projects", destination: "/projects.html" },
      { source: "/skills", destination: "/skills.html" },
      { source: "/github-projects", destination: "/github-projects.html" },
      { source: "/contact", destination: "/contact.html" },
      { source: "/privacy-policy", destination: "/privacy-policy.html" },
      { source: "/terms-of-service", destination: "/terms-of-service.html" },
      { source: "/maklu-cut", destination: "/maklu-cut/index.html" },
      { source: "/maklu-cut/", destination: "/maklu-cut/index.html" },
      { source: "/autoflow", destination: "/autoflow/index.html" },
      { source: "/autoflow/", destination: "/autoflow/index.html" },
    ];
  },
};

export default nextConfig;
