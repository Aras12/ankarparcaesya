/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'eubpsypvgqjyxvnwohln.supabase.co' },
    ],
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 2592000,
  },
  compress: true,
  async redirects() {
    return [{ source: '/bolge/kucuk-nakliye', destination: '/bolge/ankara-adiyaman-parca-nakliye', permanent: true }]
  },
  async headers() {
    return [{ source: '/:path*', headers: [{ key: 'x-site-surum', value: '2026-12-21-isr' }] }]
  },
}

module.exports = nextConfig
