import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://pgfconsulting.vercel.app"), 
  title: "P.G.F. | Luxury Consulting Firm",
  description: "Structured Solutions. Measurable Results. Expert Project Management, Event Strategy, and Business Solutions.",
  openGraph: {
    title: "P.G.F. Consulting",
    description: "Structured Solutions. Measurable Results.",
    url: "https://pgfconsulting.vercel.app",
    siteName: "P.G.F. Consulting",
    images: [
      {
        url: "https://pgfconsulting.vercel.app/images/logo-transparent.png", // Absolute live URL for WhatsApp
        width: 1200,
        height: 630,
        alt: "P.G.F. Consulting Logo",
      },
    ],
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased bg-[#0A1128]">{children}</body>
    </html>
  );
}