import { siteUrl } from "./lib/seo";
import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import MotionProvider from "./components/ui/MotionProvider";
import Nav from "./components/Nav";
import Footer from "./components/Footer";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Kango Studio",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body
        className={`${poppins.variable} bg-background text-text-light antialiased`}
      >
        <MotionProvider>
          <Nav />
          <main>{children}</main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
