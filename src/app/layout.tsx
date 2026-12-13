import type { Metadata, Viewport } from "next";
import "@fontsource-variable/geist/wght.css";
import "@fontsource-variable/merriweather/wght.css";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: {
    default: "Bynox Ecosystem Hub",
    template: "%s | Bynox",
  },
  description:
    "The public home for Bynox products, documentation, downloads, and support.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "light dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <SiteHeader />
        {children}
        <footer className="site-footer">
          <div className="site-shell footer-content">
            <span>Bynox Ecosystem</span>
            <span>Product information and resources</span>
          </div>
        </footer>
      </body>
    </html>
  );
}
