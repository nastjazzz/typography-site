import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  // Страницы как каталоги (out/works/index.html): работают на «голом»
  // nginx/http.server без try_files $uri.html (final review F2).
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
