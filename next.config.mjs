/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    serverComponentsExternalPackages: ['pdf-parse'],
  },
  webpack: (config, { isServer }) => {
    config.resolve.alias.canvas = false;
    config.resolve.alias.encoding = false;
    
    // Mark pdf-parse as external for server-side
    if (isServer) {
      config.externals = config.externals || [];
      config.externals.push('pdf-parse');
    }
    
    return config;
  },
};

export default nextConfig;
