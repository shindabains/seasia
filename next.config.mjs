/** @type {import('next').NextConfig} */
const nextConfig = {
    devIndicators: false,
    productionBrowserSourceMaps: false,
    /** Gzip/Brotli responses (Node server / compatible hosts). */
    compress: true,
    poweredByHeader: false,

    // Rewrite /uploads/* to /api/uploads/* to serve uploaded files
    async redirects() {
      return [
        {
          source: "/dubai-uae",
          destination: "/ae/ecommerce-development",
          permanent: true,
        },
        {
          source: "/salesforce-development-services",
          destination: "/partnership/salesforce",
          permanent: true,
        },
        {
          source: "/us/healthcare-software-development/thank-you",
          destination: "/lp/healthcare/usa/thankyou",
          permanent: true,
        },
        {
          source: "/lp/healthcare/ae/thankyou",
          destination: "/lp/healthcare/uae/thankyou",
          permanent: true,
        },
      ];
    },

    async rewrites() {
      return [
        {
          source: '/uploads/:path*',
          destination: '/api/uploads/:path*',
        },
      ];
    },
  
    images: {
      formats: ['image/avif', 'image/webp'],
      deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048],
      imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
      // Local files under public/ — next/image requires each root path (Next.js 15+)
      localPatterns: [
        { pathname: '/uploads/**' },
        { pathname: '/thumbnails/**' },
        { pathname: '/images/**' },
        { pathname: '/test-images/**' },
      ],
      qualities: [75, 100],
      remotePatterns: [
        {
          protocol: 'https',
          hostname: 'images.pexels.com',
          pathname: '/**',
        },
        {
          protocol: 'https',
          hostname: 'commondatastorage.googleapis.com',
          pathname: '/**',
        },
        {
          protocol: 'https',
          hostname: 'assets.goodfirms.co',
          pathname: '/**',
        },
        {
          protocol: 'https',
          hostname: 'www.seasiainfotech.com',
          pathname: '/**',
        },
        {
          protocol: 'https',
          hostname: 'img.youtube.com',
          pathname: '/**',
        },
        {
          protocol: 'https',
          hostname: 'images.unsplash.com',
          pathname: '/**',
        },
        {
          protocol: 'https',
          hostname: 'ik.imagekit.io',
          pathname: '/**',
        },
        {
          protocol: 'https',
          hostname: 'www.freepik.com',
          pathname: '/**',
        },
      ],
    },

    // Build optimizations
    webpack: (config, { isServer }) => {
      // Increase memory for webpack builds
      config.optimization = {
        ...config.optimization,
        moduleIds: 'deterministic',
      };

      // Handle large files better
      config.performance = {
        ...config.performance,
        maxAssetSize: 500000,
        maxEntrypointSize: 500000,
        hints: false,
      };

      return config;
    },

    // Turbopack configuration (silence migration warning)
    turbopack: {},

    // Experimental features for better build stability
    outputFileTracingExcludes: {
      "*": ["./uploads/**"],
    },

    compiler: {
      removeConsole: process.env.NODE_ENV === "production" ? { exclude: ["error", "warn"] } : false,
    },

    experimental: {
      optimizePackageImports: [
        "lucide-react",
        "react-icons",
        "framer-motion",
        "@radix-ui/react-select",
        "@radix-ui/react-dialog",
        "@radix-ui/react-dropdown-menu",
        "@radix-ui/react-alert-dialog",
        "@radix-ui/react-tabs",
      ],
    },

    async headers() {
      return [
        {
          source: "/_next/static/:path*",
          headers: [
            {
              key: "Cache-Control",
              value: "public, max-age=31536000, immutable",
            },
          ],
        },
        {
          source: "/images/:path*",
          headers: [
            {
              key: "Cache-Control",
              value: "public, max-age=31536000, immutable",
            },
          ],
        },
        {
          source: "/thumbnails/:path*",
          headers: [
            {
              key: "Cache-Control",
              value: "public, max-age=31536000, immutable",
            },
          ],
        },
        {
          source: "/uploads/:path*",
          headers: [
            {
              key: "Cache-Control",
              value: "public, max-age=31536000, immutable",
            },
          ],
        },
        {
          source: "/fonts/:path*",
          headers: [
            {
              key: "Cache-Control",
              value: "public, max-age=31536000, immutable",
            },
          ],
        },
        {
          source: "/favicon_io/:path*",
          headers: [
            {
              key: "Cache-Control",
              value: "public, max-age=31536000, immutable",
            },
          ],
        },
        {
          source: "/shapes/:path*",
          headers: [
            {
              key: "Cache-Control",
              value: "public, max-age=31536000, immutable",
            },
          ],
        },
        {
          source: "/logo.svg",
          headers: [
            {
              key: "Cache-Control",
              value: "public, max-age=31536000, immutable",
            },
          ],
        },
      ];
    },

    // Reduce build output verbosity
    logging: {
      fetches: {
        fullUrl: false,
      },
    },
  };
  
  export default nextConfig;
  
