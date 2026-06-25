import { createMDX } from 'fumadocs-mdx/next';
import siteConfig from './site-config.json' with { type: 'json' };

const withMDX = createMDX();

/** @type {import('next').NextConfig} */
const nextConfig = {
  basePath: siteConfig.basePath,
  output: 'export',
  images: { unoptimized: true },
  trailingSlash: false,
  transpilePackages: ['three', '@react-three/fiber', '@react-three/drei'],
  async redirects() {
    if (!siteConfig.legacyHtmlRedirects) {
      return [];
    }
    return [
      {
        source: '/:locale/:path*.html',
        destination: '/:locale/:path*',
        permanent: true,
      },
      {
        source: '/:locale/:category/:entry.html',
        destination: '/:locale/:category/:entry',
        permanent: true,
      },
    ];
  },
};

export default withMDX(nextConfig);
