/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  experimental: {
    esmExternals: false,
  },
  pageExtensions: ['ts', 'tsx'], // Only process TypeScript files as pages, ignore .jsx files
  trailingSlash: false,
  webpack: (config) => {
    config.resolve.extensions.push('.jsx')
    return config
  },
}

export default nextConfig
