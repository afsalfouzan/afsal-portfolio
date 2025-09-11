import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { PersonJSONLD } from "@/lib/seo"; // 👈 create this component in lib/seo.tsx
import ReCaptchaWrapper from "@/lib/ReCaptchaWrapper";
import Header from "./components/Header";
import Footer from "./components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Afsal Fouzan — Frontend Developer Portfolio",
  description:
    "Software Development Engineer | React.js, Next.js, Node.js | Building high-performance & scalable web apps",
  openGraph: {
    title: "Afsal Fouzan — Frontend Developer Portfolio",
    description:
      "React.js | Next.js | Node.js Developer for hire. Building scalable and high-performance web applications.",
    url: "https://your-domain.com",
    siteName: "Afsal Fouzan Portfolio",
    images: [
      {
        url: "/images/og-image.png", // 👈 replace with your actual image path
        width: 1200,
        height: 630,
        alt: "Afsal Fouzan — Frontend Developer",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Afsal Fouzan — Frontend Developer",
    description:
      "Frontend Developer | React.js, Next.js, Node.js | Building scalable web apps",
    images: ["/images/og-image.png"], // 👈 replace with your image
    creator: "@yourtwitterhandle", // 👈 optional
  },
  metadataBase: new URL("https://your-domain.com"), // 👈 your deployed domain
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased container mx-auto`}
      >
        <Header />
        <PersonJSONLD />
        <ReCaptchaWrapper>{children}</ReCaptchaWrapper>
        <Footer />
      </body>
    </html>
  );
}
