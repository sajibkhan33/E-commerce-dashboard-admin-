/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.pexels.com",
        port: "", // optional but recommended
        pathname: "/**", // this is required!
      },
    ],
  },
};

export default nextConfig;
