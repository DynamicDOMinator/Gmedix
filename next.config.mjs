/** @type {import('next').NextConfig} */

// English lives at the root of the site (/about), the other languages under a
// prefix (/ar/about, /de/about, /ru/about). Internally every page is rendered by
// app/[lang]/..., so root URLs are rewritten to /en/... without changing the address.
const nextConfig = {
  images: {
    localPatterns: [{ pathname: "/**" }],
  },
  async redirects() {
    const prefix = ["", "/ar", "/de", "/ru"];
    return [
      // The internal /en/... address must never be a second copy of a page.
      { source: "/en", destination: "/", permanent: true },
      { source: "/en/:path*", destination: "/:path*", permanent: true },
      // Two duplicate pages from the first version of the site.
      ...prefix.flatMap((p) => [
        { source: `${p}/dental-implants`, destination: `${p}/services/dental-implants`, permanent: true },
        { source: `${p}/hollywood-smile`, destination: `${p}/veneers`, permanent: true },
      ]),
    ];
  },
  async rewrites() {
    return {
      afterFiles: [
        { source: "/", destination: "/en" },
        {
          source: "/:path((?!(?:en|ar|de|ru)(?:/|$)|_next/|api/|.*\\..*).*)",
          destination: "/en/:path",
        },
      ],
    };
  },
};

export default nextConfig;
