import type { Metadata, Viewport } from "next";
import "./globals.css";

const SITE_URL = "https://towhold.in";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
 title: {
  default: "TowHold - Emergency Bike Roadside Assistance in Chennai",
  template: "%s | TowHold",
},
 description:
  "TowHold is Chennai's emergency bike roadside assistance platform. Get help for breakdowns, flat tyres, fuel delivery and bike transport by sharing your live location.",
  keywords: [
    "bike breakdown help Chennai",
    "roadside assistance Chennai",
    "two wheeler towing Chennai",
    "bike SOS Chennai",
    "emergency bike repair Chennai",
  ],
  icons: {
  icon: "/favicon.ico",
  shortcut: "/favicon.ico",
  apple: "/apple-touch-icon.png",
},
  alternates: {
  canonical: "https://towhold.in",
},
  openGraph: {
  title: "TowHold",
  description:
    "Emergency Bike Roadside Assistance in Chennai.",
  url: SITE_URL,
  siteName: "TowHold",
  locale: "en_IN",
  type: "website",
  images: [
    {
      url: "/og-image.png",
      width: 1200,
      height: 630,
      alt: "TowHold",
    },
  ],
},
  twitter: {
    card: "summary_large_image",
    title: "TowHold | Emergency Bike Roadside Assistance Chennai",
    description:
      "Emergency roadside bike assistance across Chennai. Share your location and get connected to roadside help instantly.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#0B0B0D",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap"
        />
      </head>
      <body className="font-sans bg-bg text-white antialiased min-h-screen">
        {children}
      </body>
    </html>
  );
}
