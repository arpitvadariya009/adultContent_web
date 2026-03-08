/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false, // flushes hooks double-invocation in dev
  images: {
    domains: ['img.doppiocdn.com', 'via.placeholder.com', 'edge-hls.saawsedge.com'],
  },
  async rewrites() {
    return [
      {
        source: '/stream-proxy/:path*',
        destination: 'https://edge-hls.growcdnssedge.com/:path*',
      },
      {
        source: '/saaws-proxy/:path*',
        destination: 'https://edge-hls.saawsedge.com/:path*',
      },
      {
        source: '/media-proxy/:path*',
        destination: 'https://media-hls.growcdnssedge.com/:path*',
      },
      {
        source: '/static-proxy/:path*',
        destination: 'https://static-proxy.strpst.com/:path*',
      },
    ];
  },
};

export default nextConfig;
