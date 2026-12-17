/** @type {import('next').NextConfig} */
const nextConfig = {
  // Gera HTML estático em ./out para servir direto pelo nginx
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
}

export default nextConfig
