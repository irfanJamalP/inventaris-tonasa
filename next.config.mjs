const demoSetting = process.env.NEXT_PUBLIC_PORTFOLIO_DEMO;
const staticDemo = demoSetting === 'true';
const hostedDemo = demoSetting !== 'false'
  && process.env.VERCEL === '1'
  && !process.env.DATABASE_URL;

/** @type {import('next').NextConfig} */
const nextConfig = {
  ...(staticDemo ? { output: 'export', trailingSlash: true } : {}),
  env: {
    NEXT_PUBLIC_PORTFOLIO_DEMO: String(staticDemo || hostedDemo),
  },
};

export default nextConfig;
