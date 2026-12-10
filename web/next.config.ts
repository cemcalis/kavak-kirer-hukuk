import type { NextConfig } from 'next';
import path from 'node:path';

const review = process.env.SITE_REVIEW === 'true';

const config: NextConfig = {
  poweredByHeader: false,
  turbopack: { root: path.resolve(process.cwd(), '..') },
  ...(review && {
    output: 'export',
    trailingSlash: true,
    images: { unoptimized: true },
  }),
};

export default config;
