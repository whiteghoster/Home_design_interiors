/** @type {import('next').NextConfig} */
const payloadURL = new URL(process.env.PAYLOAD_URL || "http://localhost:3001");

const nextConfig = {
  images: {
    formats: ["image/webp"],
    deviceSizes: [360, 480, 640, 828, 1080, 1600],
    imageSizes: [32, 64, 128, 256, 384],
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
