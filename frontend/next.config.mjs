// next.config.mjs
import path from 'path';

const nextConfig = {
  output: 'export',
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || '',
  distDir: 'build',
  trailingSlash: true,
  webpack(config) {
    // Asegúrate de no pisar otros alias que ya existan
    config.resolve.alias = {
      ...(config.resolve.alias || {}),
      '@app': path.resolve(process.cwd(), 'app'),
    };
    return config;
  },
};

export default nextConfig;
