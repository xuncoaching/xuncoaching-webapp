import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // ปิด cacheComponents / partialPrefetching เพราะตัวแปลง Cloudflare (OpenNext) ยังรองรับไม่เต็มที่
  // เว็บนี้ทุกหน้าเป็น static อยู่แล้ว ปิดแล้วหน้าตาและความเร็วไม่เปลี่ยน
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
