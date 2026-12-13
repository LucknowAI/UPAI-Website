// Pages with a Markdown version (keep in step with lib/agent-content.ts and middleware.ts).
const MARKDOWN_PAGES = { '/': '/index.md', '/about': '/about.md', '/what-we-do': '/what-we-do.md', '/events': '/events.md', '/partner': '/partner.md', '/join': '/join.md', '/projects': '/projects.md', '/faqs': '/faqs.md', '/support': '/support.md', '/governance': '/governance.md', '/contact_us': '/contact_us.md' };

// RFC 8288 Link headers so agents can find the Markdown version, llms.txt and the MCP server.
function agentHeaders() {
  return Object.entries(MARKDOWN_PAGES).map(([page, md]) => {
    const links = [`<${md}>; rel="alternate"; type="text/markdown"`];
    if (page === '/') {
      links.push(
        '</llms.txt>; rel="describedby"; type="text/plain"',
        '</.well-known/mcp/server-card.json>; rel="service-desc"; type="application/json"',
        '</sitemap.xml>; rel="sitemap"; type="application/xml"'
      );
    }
    return {
      source: page,
      headers: [
        { key: 'Link', value: links.join(', ') },
      ],
    };
  });
}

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
      ...agentHeaders(),
    ];
  },
  async rewrites() {
    return [
      { source: '/.well-known/mcp/server-card.json', destination: '/mcp/server-card' },
      { source: '/index.md', destination: '/md' },
      { source: '/:page(about|what-we-do|events|partner|join|projects|faqs|support|governance|contact_us).md', destination: '/md/:page' },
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
