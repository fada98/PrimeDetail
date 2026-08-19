import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://primedetail.example.com"),
  title: "PrimeDetail | Premium Car Detailing in Gdańsk",
  description:
    "Professional car detailing in Gdańsk. Ceramic coatings, paint correction, interior detailing and premium vehicle protection.",
  openGraph: {
    title: "PrimeDetail | Premium Car Detailing in Gdańsk",
    description:
      "Professional paint correction, ceramic coatings and premium vehicle care in Gdańsk.",
    type: "website",
    url: "/",
    locale: "en_PL",
    siteName: "PrimeDetail",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "PrimeDetail premium car detailing studio" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "PrimeDetail | Premium Car Detailing in Gdańsk",
    description: "Precision care for cars worth caring about.",
    images: ["/og.jpg"],
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
  alternates: { canonical: "/" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${manrope.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
