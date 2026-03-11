'use client';
import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SocialFloating from "@/components/layout/SocialFloating";
import EmergencyFloating from "@/components/layout/EmergencyFloating";
import ChatBot from "@/components/layout/ChatBot";
import { usePathname } from "next/navigation";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdminRoute = pathname?.startsWith('/admin');

  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <script src="https://checkout.razorpay.com/v1/checkout.js" async></script>
      </head>
      <body className={`min-h-screen ${isAdminRoute ? '' : 'flex flex-col bg-cream-100'}`}>
        {!isAdminRoute && <Navbar />}
        <main className={isAdminRoute ? '' : 'flex-1'} id="main-content">
          {children}
        </main>
        {!isAdminRoute && (
          <>
            <SocialFloating />
            <EmergencyFloating />
            <ChatBot />
            <Footer />
          </>
        )}
      </body>
    </html>
  );
}
