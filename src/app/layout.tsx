import type { Metadata } from "next";
import { Playfair_Display, Montserrat } from "next/font/google";
import "./globals.css";

// --- NEW IMPORT: The Physics Engine ---
import { SmoothScroll } from "@/components/ui/smooth-scroll";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "P.G.F. | Luxury Consulting Firm",
  description: "Project Management, Event Strategy, and Business Solutions by Precious Gift Fortune.",
  metadataBase: new URL("https://pgf-consulting.vercel.app"),
  icons: {
    icon: "/images/logo-transparent.png", 
    apple: "/images/logo-transparent.png", 
  },
  openGraph: {
    title: "Precious Gift Fortune | Consulting",
    description: "We deliver structured, results-driven solutions that help organizations successfully plan and execute projects.",
    url: "https://pgf-consulting.vercel.app",
    siteName: "P.G.F. Consulting",
    images: [
      {
        url: "/images/logo-transparent.png", 
        width: 1200,
        height: 630,
        alt: "P.G.F. Luxury Consulting Logo",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Precious Gift Fortune | Consulting",
    description: "Project Management, Event Strategy, and Business Solutions.",
    images: ["/images/logo-transparent.png"], 
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${playfair.variable} ${montserrat.variable} font-sans antialiased bg-[#F4F4F0] cursor-none`}>
        
        {/* WE WRAP THE ENTIRE APP IN THE LENIS ENGINE */}
        <SmoothScroll>
          {children}
        </SmoothScroll>

      </body>
    </html>
  );
}