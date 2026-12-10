/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      { hostname: "res.cloudinary.com" },
      { hostname: "www.w3.org" },
    ],
  },
};

module.exports = nextConfig;
