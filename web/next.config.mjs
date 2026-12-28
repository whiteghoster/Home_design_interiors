/** @type {import('next').NextConfig} */
const payloadURL = new URL(process.env.PAYLOAD_URL || "http://localhost:3001");

const nextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [360, 480, 640, 750, 828, 960, 1080, 1200, 1600],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    remotePatterns: [
      {
        protocol: payloadURL.protocol.replace(":", ""),
        hostname: payloadURL.hostname,
        ...(payloadURL.port ? { port: payloadURL.port } : {}),
        pathname: "/media/**",
      },
      {
        protocol: payloadURL.protocol.replace(":", ""),
        hostname: payloadURL.hostname,
        ...(payloadURL.port ? { port: payloadURL.port } : {}),
        pathname: "/api/media/file/**",
      },
    ],
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Strict-Transport-Security", value: "max-age=63072000" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
