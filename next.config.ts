// import type { NextConfig } from "next";

// const nextConfig: NextConfig = {
//   /* config options here */
// };

// export default nextConfig;
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
       {
        protocol: "https",
        hostname: "event.vohnetwork.com",
      },
      {
        protocol: "https",
        hostname: "voh-buckets.s3.ap-south-1.amazonaws.com",
      },
      {
        protocol: "https",
        hostname: "voh-buckets.s3.amazonaws.com",
      },
      {
        protocol: 'http',
        hostname: 'localhost',
        port: '5000',
      },
    ],
  },
};

export default nextConfig;
