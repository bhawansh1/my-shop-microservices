import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Image from "next/image";
import Link from "next/link";
import { Bell, House, ShoppingCart } from "lucide-react";
import Providers from "@/components/Providers";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});
export const metadata = {
  title: "Singh Shop | AI-Powered Premium Shopping",
  description: "Experience the future of shopping with Singh Shop",
};



export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        suppressHydrationWarning={true}
        className={`${geistSans.variable} ${geistMono.variable} antialiased max-w-7xl mx-auto px-16 lg:px-0`}
      >
        <Providers>
          <nav className="flex justify-between items-center py-4 mb-8">
            <div className="flex items-center gap-4">
              <Image src="/logo.png" alt="logo" width={50} height={50} className="invert-0 dark:invert" />
              <Link href="/" className="text-2xl font-black text-primary tracking-tighter">
                Singh Shop
              </Link>
            </div>
            <div className="flex items-center gap-6">
              <House className="w-5 h-5" />
              <Bell className="w-5 h-5" />
              <ShoppingCart className="w-5 h-5" />
              <Image
                src="/avatar.png"
                alt="avatar"
                width={32}
                height={32}
                className="rounded-full border border-gray-300"
              />
            </div>
          </nav>
          {children}
        </Providers>
      </body>
    </html>
  );
}
