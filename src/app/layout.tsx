import type { Metadata } from "next";
import Header from "@/components/layuot/Header";
import Footer from "@/components/layuot/Footer";
import { Geist, Geist_Mono, Cormorant_Garamond } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Легіт Надії — громадська організація",
  description:
    "Теплий подих підтримки там, де його потребують найбільше. Гуманітарна допомога, підтримка сімей, дитячі табори.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="uk">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${cormorant.variable} antialiased`}
      >
        <Header />
      <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
