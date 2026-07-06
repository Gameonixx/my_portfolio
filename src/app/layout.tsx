import type { Metadata } from "next";
import { Inter, Bebas_Neue, JetBrains_Mono, Playfair_Display } from "next/font/google";
import "./globals.css";
import SmoothScrolling from "@/components/layout/SmoothScrolling";
import FixedFolio from "@/components/layout/FixedFolio";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const bebasNeue = Bebas_Neue({
  variable: "--font-bebas",
  weight: "400",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
});

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Kavya Srivastava | Creative Technologist",
  description: "Product Designer and Software Engineer. An interactive editorial portfolio.",
  keywords: ["Software Engineer", "Product Designer", "Creative Technologist", "Frontend Developer", "Next.js", "GSAP", "Awwwards"],
  authors: [{ name: "Kavya Srivastava" }],
  creator: "Kavya Srivastava",
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://kavyasrivastava.com",
    title: "Kavya Srivastava | Creative Technologist",
    description: "Product Designer and Software Engineer. An interactive editorial portfolio.",
    siteName: "Kavya Srivastava",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kavya Srivastava | Creative Technologist",
    description: "Product Designer and Software Engineer. An interactive editorial portfolio.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${bebasNeue.variable} ${jetbrainsMono.variable} ${playfairDisplay.variable} antialiased selection:bg-[#111111] selection:text-[#F8F4EE]`}
      >
        <SmoothScrolling>
          <FixedFolio />
          {children}
        </SmoothScrolling>
      </body>
    </html>
  );
}
