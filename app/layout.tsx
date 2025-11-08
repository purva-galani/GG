import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({ 
  subsets: ["latin"],
  display: 'swap',
});

export const metadata: Metadata = {
  title: "GG GALANI GROUP - Premier Brand Ambassador Recruitment & Marketing",
  description: "GG GALANI GROUP connects talented brand ambassadors with leading global brands. Join our team for competitive pay, career growth, and professional development opportunities across the UK.",
  keywords: "brand ambassadors, marketing jobs, recruitment, brand representation, career opportunities, GG GALANI GROUP",
  authors: [{ name: "GG GALANI GROUP" }],
  openGraph: {
    title: "GG GALANI GROUP - Brand Ambassador Recruitment",
    description: "Join the leading brand ambassador agency in the UK",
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
      <body className={`${inter.className} antialiased`}>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}