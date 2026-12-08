import type { NextConfig } from "next";

// The client's website.docx defines four pages. Older URLs forward to the matching section; any query string
// (e.g. /booking?service=Yoga) is passed through. Temporary, because the site has not launched yet.
const moved: [string, string][] = [
  ["/booking", "/contact#booking"],
  ["/faq", "/contact#faq"],
  ["/how-it-works", "/services#how-it-works"],
  ["/services/counselling", "/services#counselling"],
  ["/services/yoga", "/services#yoga"],
  ["/why-us", "/#why-choose-us"],
  ["/approach", "/about#our-approach"],
  ["/professionals", "/about#aravind"],
  ["/professionals/:slug", "/about#:slug"],
];

const nextConfig: NextConfig = {
  async redirects() {
    return moved.map(([source, destination]) => ({ source, destination, permanent: false }));
  },
};

export default nextConfig;
