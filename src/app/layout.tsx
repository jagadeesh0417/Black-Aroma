import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { CartSidebar } from "@/components/layout/cart-sidebar";
import { SearchModal } from "@/components/layout/search-modal";
import { WhatsAppButton } from "@/components/layout/whatsapp-button";
import { Toaster } from "react-hot-toast";
import { LenisProvider } from "@/components/providers/lenis-provider";

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://blackaroma.com";

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: "BLACK AROMA | Premium Masala - Love in Every Spice",
    template: "%s | BLACK AROMA",
  },
  description: "Hand-selected premium spices from the finest regions of India. Aged to perfection for unparalleled flavor. Love in Every Spice.",
  keywords: "premium masala, garam masala, spices, black aroma, indian spices, luxury spices",
  openGraph: {
    title: "BLACK AROMA | Premium Masala",
    description: "Love in Every Spice - Hand-selected premium spices from India",
    type: "website",
    locale: "en_IN",
    siteName: "BLACK AROMA",
  },
  twitter: {
    card: "summary_large_image",
    title: "BLACK AROMA | Premium Masala",
    description: "Love in Every Spice - Hand-selected premium spices from India",
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/logo.png",
    apple: "/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased">
        <LenisProvider>
          <Header />
          <CartSidebar />
          <SearchModal />
          <WhatsAppButton />
          <main className="min-h-screen">{children}</main>
          <Footer />
        </LenisProvider>
        <Toaster
          position="top-right"
          toastOptions={{
            style: { background: "#1A1A1A", color: "#F8F4EE", border: "1px solid rgba(255,255,255,0.1)" },
            success: { iconTheme: { primary: "#D4A55A", secondary: "#050505" } },
          }}
        />
      </body>
    </html>
  );
}
