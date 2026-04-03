import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Script from "next/script";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Apex Fitness Dubai | Premium Gym & Fitness Center in Al Mina",
  description:
    "Apex Fitness Dubai — elite gym and fitness center in Al Mina, Dubai. Expert trainers, premium equipment, group classes, and flexible memberships. Start your transformation today.",
  keywords:
    "gym Dubai, fitness studio Dubai, gym membership Dubai, Al Mina gym, personal training Dubai, fitness center Dubai, bodybuilding Dubai, crossfit Dubai",
  metadataBase: new URL("https://apex-fitness-dubai.vercel.app"),
  alternates: { canonical: "/" },
  openGraph: {
    title: "Apex Fitness Dubai | Premium Gym in Al Mina",
    description:
      "Elite gym and fitness center in Al Mina, Dubai. Expert trainers, premium equipment, flexible memberships.",
    url: "https://apex-fitness-dubai.vercel.app",
    siteName: "Apex Fitness Dubai",
    locale: "en_AE",
    type: "website",
    images: [
      {
        url: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1200&q=80",
        width: 1200,
        height: 630,
        alt: "Apex Fitness Dubai gym interior",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Apex Fitness Dubai | Premium Gym in Al Mina",
    description:
      "Elite gym and fitness center in Al Mina, Dubai. Expert trainers, premium equipment, flexible memberships.",
    images: [
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1200&q=80",
    ],
  },
  robots: { index: true, follow: true },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Apex Fitness Dubai",
  image:
    "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1200&q=80",
  "@id": "https://apex-fitness-dubai.vercel.app",
  url: "https://apex-fitness-dubai.vercel.app",
  telephone: "+971585324519",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Al Mina Road",
    addressLocality: "Dubai",
    addressCountry: "AE",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 25.2466,
    longitude: 55.2861,
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday",
    ],
    opens: "05:00",
    closes: "01:00",
  },
  priceRange: "$$",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Script
          strategy="afterInteractive"
          src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"
        />
        <Script id="ga4" strategy="afterInteractive">
          {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','G-XXXXXXXXXX');`}
        </Script>
      </head>
      <body className={`${inter.className} bg-black text-white antialiased`}>
        {children}
      </body>
    </html>
  );
}
