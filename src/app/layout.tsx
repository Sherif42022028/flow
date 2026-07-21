import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { WhatsAppFloating } from "@/components/whatsapp-floating";
import Script from "next/script";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
});

export const metadata: Metadata = {
  title: "FLOW | Premium Youth Streetwear",
  description: "Minimalist streetwear design blended with luxury gold details. Order directly and secure your vibe via WhatsApp. Cash on Delivery in Egypt.",
  keywords: "streetwear, fashion, luxury t-shirts, gold embroidery, youth clothing, Egypt fashion, WhatsApp order",
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"),
  openGraph: {
    title: "FLOW | Premium Youth Streetwear",
    description: "Order directly and secure your vibe via WhatsApp. Cash on Delivery available.",
    images: ["/images/hero-banner.png"],
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
  }: Readonly<{
    children: React.ReactNode;
  }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} font-inter antialiased min-h-screen flex flex-col bg-background text-foreground transition-colors duration-300`}
      >
        <ThemeProvider>
          <Header />
          <main className="flex-grow flex flex-col">
            {children}
          </main>
          <Footer />
          <WhatsAppFloating />
        </ThemeProvider>
        <Script 
          src="https://rodlliai.vercel.app/widget.js" 
          data-merchant="fl0w" 
          strategy="afterInteractive" 
        />
      </body>
    </html>
  );
}
