/** @type {import('next').NextConfig} */
const devOrigins = [
  'http://192.168.1.147:3000',
  'http://localhost:3000',
];

const nextConfig = {
  reactStrictMode: true,
  allowedDevOrigins: devOrigins,
};

module.exports = nextConfig;
