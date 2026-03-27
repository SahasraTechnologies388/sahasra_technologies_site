import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const geistSans = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Sahasra Technologies — Expert Database Training & Consulting",
    template: "%s | Sahasra Technologies",
  },
  description:
    "Master PostgreSQL and MySQL with expert-led training from Sahasra Technologies. Beginner to advanced courses with real-time lab focus and industry certification.",
  keywords: [
    "PostgreSQL Training",
    "MySQL Administration",
    "Database Courses Hyderabad",
    "Ameerpet IT Training",
    "DBA Certification",
    "Sahasra Technologies",
  ],
  openGraph: {
    title: "Sahasra Technologies — Expert Database Training & Consulting",
    description:
      "Transform your career with expert database administration training and real-world certification.",
    type: "website",
    url: "https://www.sahasraittech.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen bg-background text-foreground`}
      >
        <Navbar />
        <main className="pt-16">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
