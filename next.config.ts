import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Telefonun bağlanması için gereken izin
  allowedDevOrigins: ['192.168.0.42:3000', '192.168.0.42', 'localhost:3000'],
  
  // Resim hataları sayfayı dondurmasın diye
  images: {
    unoptimized: true,
  },
};

export default nextConfig;