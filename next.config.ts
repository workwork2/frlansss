/** @type {import('next').NextConfig} */
import path from 'path'

const nextConfig = {
  reactStrictMode: true,
  sassOptions: {
    // Оставляем только эту опцию.
    // Она позволяет использовать короткие пути в импортах, например @use 'base/variables'.
    includePaths: [path.join(process.cwd(), 'src/styles')],
  },
}

export default nextConfig
