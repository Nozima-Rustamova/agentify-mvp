/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  env: {
    NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY: process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY,
    AGENT_API_URL: process.env.AGENT_API_URL || 'http://localhost:3001',
  },
}

module.exports = nextConfig
