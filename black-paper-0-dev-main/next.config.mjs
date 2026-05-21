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
  async rewrites() {
    return [
      {
        source: '/services/:category/:subcategory/:slug',
        destination: '/services/:slug',
      },
      {
        source: '/services/:category/:subcategory/:group/:slug',
        destination: '/services/:slug',
      },
    ];
  },
  webpack(config, { isServer }) {
    // Ignore optional TypeORM dependencies
    if (isServer) {
      config.externals.push(
        "mysql", "mysql2", "mssql", "oracledb", "pg", "pg-native", "pg-query-stream", "mongodb", "redis", "ioredis", "typeorm-aurora-data-api-driver", "hdb-pool", "@sap/hana-client", "react-native-sqlite-storage"
      );
    }

    config.resolve.alias = {
      ...config.resolve.alias,
      'react-native$': 'react-native-web',
    };

    // Ignore critical dependency warnings for TypeORM
    config.module.exprContextCritical = false;

    config.watchOptions = {
      ...(config.watchOptions || {}),
      ignored: [
        "**/.next/**",
        "**/.next.stale-*/**",
        "**/data/blogs/**",
        "**/node_modules/**",
      ],
    };

    // Add SVG support
    config.module.rules.push({
      test: /\.svg$/i,
      issuer: /\.[jt]sx?$/,
      use: ['@svgr/webpack'],
    });

    return config;
  },
}

export default nextConfig
