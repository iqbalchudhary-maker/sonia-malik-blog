import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"] });

// Vercel aur Mobile performance ke liye optimized viewport
export const viewport: Viewport = {
  themeColor: "#2563eb",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  // Domain set karna zaroori hai taake absolute URLs kaam karein SEO ke liye
  metadataBase: new URL('https://soniamalik-seo.vercel.app'), 
  title: {
    default: "Sonia Malik | SEO Expert & Digital Strategist",
    template: "%s | Sonia Malik"
  },
  description: "Learn proven SEO strategies, organic ranking tips, and digital marketing insights from Sonia Malik. Boost your online visibility today.",
  keywords: [
    "SEO Expert", 
    "Search Engine Optimization", 
    "Digital Marketing", 
    "Sonia Malik", 
    "Google Ranking Tips", 
    "Organic Growth", 
    "Content Strategy", 
    "Keyword Research",
    "General Blog"
  ],
  authors: [{ name: "Sonia Malik" }],
  
  // Facebook, WhatsApp, LinkedIn ke liye Viral OpenGraph Tags
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://soniamalik-seo.vercel.app",
    siteName: "Sonia Malik SEO Blog",
    title: "Sonia Malik | SEO Expert & Digital Strategist",
    description: "Expert advice on Search Engine Optimization and Digital Growth.",
    images: [{ 
      url: "/seo-og-image.png", 
      width: 1200, 
      height: 630, 
      alt: "Sonia Malik - SEO Expert" 
    }],
  },

  // Twitter/X ke liye optimized tags
  twitter: {
    card: "summary_large_image",
    title: "Sonia Malik | SEO & Digital Marketing Expert",
    description: "Tips and tricks to dominate Google Search results.",
    images: ["/seo-og-image.png"],
  },

  // Search engines ko index karne ki permission
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} bg-slate-50 text-slate-900 flex flex-col min-h-screen`}>
        <Navbar />
        {/* Is main tag ke andar aapka sara content SEO friendly structure mein ayega */}
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}