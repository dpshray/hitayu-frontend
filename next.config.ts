import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // images: {
  //   // remotePatterns: [
  //   //   {
  //   //     protocol: 'http',
  //   //     hostname: '192.168.1.212',
  //   //     port: '3000', 
  //   //     pathname: '/storage/**',
  //   //   },
  //   // ],
  //   domains: ['192.168.1.212'],
  // },
  images: {
    remotePatterns: [
      {
        protocol: 'http',
        hostname: '192.168.1.82',
        port: '3000', 
        pathname: '/storage/**',
      },
      {
        protocol: 'https',
        hostname: 'api.hitayuclinic.com',
        pathname: '/storage/**',
      },
    ],
  },
};

export default nextConfig;
