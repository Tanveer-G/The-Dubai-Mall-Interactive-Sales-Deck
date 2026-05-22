import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'picsum.photos' },
      { protocol: 'https', hostname: 'video.wixstatic.com' },
      { protocol: 'https', hostname: 'assets.mixkit.co' },
    ],
  },
}

export default nextConfig
