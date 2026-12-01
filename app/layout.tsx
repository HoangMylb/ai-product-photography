import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import JsonLd from "@/components/JsonLd";
import "@/app/globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
  ? new URL(process.env.NEXT_PUBLIC_SITE_URL)
  : process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? new URL(`https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`)
    : undefined;

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#F8F3EA",
};

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: siteUrl } : {}),
  title: "AI Product Photography for Beauty Brands | Nguyen Hoang My",
  description:
    "Styled AI product photos for skincare, perfume and handbag brands, made from one photo of your product. 5 images from $15, delivered in 2 days via Fiverr.",
  robots: {
    index: true,
    follow: true,
    "max-image-preview": "large",
  },
  authors: [{ name: "Nguyen Hoang My" }],
  openGraph: {
    type: "website",
    siteName: "Nguyen Hoang My, AI product photography",
    title: "AI product photos for skincare, perfume and handbags",
    description:
      "Send one product photo and get styled campaign images with your label and colours unchanged. From $15 on Fiverr.",
    images: [
      {
        url: "/share.jpg",
        width: 1200,
        height: 630,
        alt: "Before and after: a plain vitamin C serum packshot turned into a styled poster",
      },
    ],
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "AI product photos for skincare, perfume and handbags",
    description:
      "Send one product photo and get styled campaign images with your label and colours unchanged. From $15 on Fiverr.",
    images: ["/share.jpg"],
  },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
  },
  other: {
    "site-kind": "other",
    "page-type": "service",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preload" as="image" href="/img/hero-beauty-ivory.jpg" fetchPriority="high" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400;1,500&family=Jost:wght@300;400;500&display=swap"
          rel="stylesheet"
        />
        <JsonLd />
      </head>
      <body>{children}</body>
    </html>
  );
}
