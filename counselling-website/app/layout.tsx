import type { Metadata, Viewport } from "next";
import "@fontsource-variable/geist";
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import SiteChrome from "./components/SiteChrome";
import { site } from "./lib/site";

export const metadata: Metadata = {
  title: "HRLLEKHA CREATIONS – Counselling & Yoga",
  description: site.description,
};

export const viewport: Viewport = {
  themeColor: "#7a35ff",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col">
        <SiteChrome header={<Header />} footer={<Footer />}>
          {children}
        </SiteChrome>
      </body>
    </html>
  );
}
