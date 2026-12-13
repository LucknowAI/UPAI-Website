/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
          { key: 'Strict-Transport-Security', value: 'max-age=31536000' },
        ],
      },
      {
        source: '/favicon.ico',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=604800' }],
      },
    ];
  },
  output: 'standalone',
  async redirects() {
    // The old hero button pointed to /contact, which never existed.
    return [
      { source: '/contact', destination: '/contact_us', permanent: true },
      // Chapters became part of the About page.
      { source: '/labs', destination: '/about#organisation', permanent: true },
    ];
  },
  images: {
    // AVIF first: the hero photo is the largest thing on the home page.
    formats: ['image/avif', 'image/webp'],
    // Resized images were cached for 60 seconds, so every visit re-checked them.
    // Photos and logos change rarely; 30 days.
    minimumCacheTTL: 2592000,
    remotePatterns: [
      { protocol: 'https', hostname: 'cdn-images-1.medium.com' },
      { protocol: 'https', hostname: 'images.unsplash.com' },
    ],
  },
}

module.exports = nextConfig
