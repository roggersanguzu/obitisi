import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://obitisi.app"),
  title: {
    default: "O'bitisi | Private Recovery Tracker",
    template: "%s | O'bitisi",
  },
  description: "A private offline recovery tracker with daily check-ins, progress insights, an urge reset timer, private journaling, and local-only storage.",
  applicationName: "O'bitisi",
  keywords: [
    "private recovery tracker",
    "offline habit tracker",
    "urge management",
    "recovery calendar",
    "private journal",
    "progress tracker",
  ],
  authors: [{ name: "O'bitisi" }],
  creator: "O'bitisi",
  publisher: "O'bitisi",
  category: "health",
  manifest: "/manifest.webmanifest",
  alternates: { canonical: "/" },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png" },
    ],
    apple: [{ url: "/obitisi-icon-512.png", type: "image/png" }],
  },
  openGraph: {
    type: "website",
    title: "O'bitisi | Private Recovery Tracker",
    description: "Private, offline recovery tracking that keeps your personal journey on your device.",
    siteName: "O'bitisi",
    images: [{ url: "/obitisi-icon-512.png", width: 512, height: 512, alt: "O'bitisi app icon" }],
  },
  twitter: {
    card: "summary",
    title: "O'bitisi | Private Recovery Tracker",
    description: "Private offline recovery tracking with local-only storage.",
    images: ["/obitisi-icon-512.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#17192d",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "SoftwareApplication",
              name: "O'bitisi",
              applicationCategory: "HealthApplication",
              operatingSystem: "Web",
              description: "A private offline recovery tracker with local-only data storage.",
              offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
              featureList: [
                "Daily recovery calendar",
                "Private local journal",
                "Offline access",
                "Urge reset timer",
                "Recovery insights",
                "Discreet mode",
              ],
            }).replace(/</g, "\\u003c"),
          }}
        />
      </body>
    </html>
  );
}
