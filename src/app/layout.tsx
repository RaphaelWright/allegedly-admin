import type { Metadata, Viewport } from "next";
import "@fontsource/anton/latin-400.css";
import "@fontsource/playfair-display/latin-900-italic.css";
import "@fontsource/dm-sans/latin-400.css";
import "@fontsource/dm-sans/latin-700.css";
import "@fontsource/caveat/latin-600.css";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Records room · Allegedly.",
    template: "%s · Records room",
  },
  robots: { index: false, follow: false, noarchive: true },
  referrer: "no-referrer",
};
export const viewport: Viewport = {
  themeColor: "#FAF6ED",
  viewportFit: "cover",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
