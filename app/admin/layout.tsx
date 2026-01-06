import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "../globals.css";
import { LogOut, MailCheck, MessageSquare, MonitorSmartphone, TableConfig, User } from "lucide-react";
import Link from "next/link";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Projete JF",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
        
      
        <div className="fixed bottom-0 left-0 w-full bg-white border-t border-gray-300">
            <nav className="flex justify-around items-center py-2">
                
                <Link href="/admin/estatisticas" className="flex flex-col items-center text-gray-600 hover:text-blue-700 transition">
                    <MonitorSmartphone size={26} />
                    <span className="text-xs mt-1">Estatísticas</span>
                </Link>
                <Link href="/" className="flex flex-col items-center text-gray-600 hover:text-blue-700 transition">
                    <LogOut size={26} />
                    <span className="text-xs mt-1">Logout</span>
                </Link>
            </nav>
        </div>
      </body>
    </html>
  );
}
