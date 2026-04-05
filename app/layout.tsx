import type { Metadata } from "next";
import localFont from "next/font/local";
import { Bebas_Neue, Inter } from "next/font/google";
import "./globals.css";
import SmoothScroll from "./components/SmoothScroll";
import JsonLd from "./components/JsonLd";

const drippingMarker = localFont({
  src: "./fonts/adrip1.ttf",
  variable: "--font-dripping-marker",
});

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://venettoburger.cz"),
  title: {
    default: "Venetto Burger – Burgery & Rozvoz | Nový Bydžov",
    template: "%s | Venetto Burger Nový Bydžov",
  },
  description: "Venetto Burger v Novém Bydžově – čerstvé burgery, tortilly, přílohy a omáčky. Rozvoz po Novém Bydžově a okolí. Objednávky na tel. 607 741 803. Otevřeno denně.",
  keywords: [
    "burger Nový Bydžov",
    "Venetto Burger",
    "rozvoz burger Nový Bydžov",
    "hamburgery Nový Bydžov",
    "tortilla Nový Bydžov",
    "fast food Nový Bydžov",
    "chicken burger",
    "BBQ burger",
    "burgery rozvoz",
    "venettoburger.cz",
  ],
  authors: [{ name: "Venetto Burger" }],
  creator: "Venetto Burger",
  publisher: "Venetto Burger",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://venettoburger.cz",
  },
  openGraph: {
    title: "Venetto Burger – Burgery & Rozvoz | Nový Bydžov",
    description: "Čerstvé burgery, tortilly a přílohy s rozvozen po Novém Bydžově a okolí. Objednávky: 607 741 803.",
    url: "https://venettoburger.cz",
    siteName: "Venetto Burger",
    locale: "cs_CZ",
    type: "website",
    images: [
      {
        url: "https://venettoburger.cz/hotpicture.png",
        width: 1200,
        height: 630,
        alt: "Venetto Burger Nový Bydžov – burgery a rozvoz",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Venetto Burger – Burgery & Rozvoz | Nový Bydžov",
    description: "Čerstvé burgery, tortilly a přílohy s rozvozen po Novém Bydžově a okolí. Objednávky: 607 741 803.",
    images: ["https://venettoburger.cz/hotpicture.png"],
  },
  verification: {
    google: "ySrchOlX5k1BY6W3P7B320EwlAEGEwnIt",
  },
  category: "restaurant",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="cs" className={`${drippingMarker.variable} ${bebasNeue.variable} ${inter.variable}`}>
      <body className="min-h-full flex flex-col bg-[#0a0a0a] text-white">
        <JsonLd />
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
