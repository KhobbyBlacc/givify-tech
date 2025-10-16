import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { Toaster } from "@/components/ui/sonner";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Givify Technologies - Innovating Technology. Empowering Growth.",
  description: "We provide reliable and scalable IT, Media, and AI-driven solutions to grow your business with confidence. IT Consultations, Software Development, Media Coverage, and more.",
  keywords: "IT solutions, software development, AI development, media coverage, photography, computer hardware, Ghana, Accra",
  authors: [{ name: "Givify Technologies" }],
  creator: "Givify Technologies",
  publisher: "Givify Technologies",
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://givifytechnologies.com",
    title: "Givify Technologies - Innovating Technology. Empowering Growth.",
    description: "We provide reliable and scalable IT, Media, and AI-driven solutions to grow your business with confidence.",
    siteName: "Givify Technologies",
  },
  twitter: {
    card: "summary_large_image",
    title: "Givify Technologies - Innovating Technology. Empowering Growth.",
    description: "We provide reliable and scalable IT, Media, and AI-driven solutions to grow your business with confidence.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans antialiased bg-givify-bg text-givify-text">
        <Navbar />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
        <Toaster />
      </body>
    </html>
  );
}
