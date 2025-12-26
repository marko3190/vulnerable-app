/** @type {import('next').NextConfig} */
const nextConfig = {
    // 🚨 VULNERABILITY: Source maps enabled in production
    productionBrowserSourceMaps: true,

    // 🚨 VULNERABILITY: Exposing sensitive headers
    async headers() {
        return [
            {
                source: '/:path*',
                headers: [
                    {
                        key: 'X-Powered-By',
                        value: 'Next.js 15.0.0', // Information Disclosure
                    },
                    {
                        key: 'X-Generator',
                        value: 'VulnerableApp v1.0', // Information Disclosure
                    },
                    {
                        key: 'Server',
                        value: 'Apache/2.4.50 (Unix)', // Information Disclosure (Fake)
                    },
                ],
            },
        ];
    },
};

export default nextConfig;
