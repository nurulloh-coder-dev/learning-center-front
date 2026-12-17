import type { NextConfig } from "next";

// Statik eksport: landing ilova bilan bitta Caddy serverida turadi
// (alia.uz — landing, alia.uz/login, /admin ... — ilova). Node server kerak emas.
const nextConfig: NextConfig = {
  output: "export",
  // Eksportda rasm optimallashtirish serveri yo'q — rasmlar o'zicha beriladi
  // (jamoa rasmlari shuning uchun oldindan kichik WebP qilib qo'yilgan).
  images: { unoptimized: true },
  experimental: {
    // Ikki root layout (`app/(uz)`, `app/(ru)`) — umumiy 404 sahifa uchun.
    globalNotFound: true,
  },
};

export default nextConfig;
