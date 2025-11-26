import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Image from "next/image";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SecHunt",
  description: "My Tools for hunting.",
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
        <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
          <main className="flex min-h-screen w-full max-w-7xl flex-col items-center justify-between py-16 px-16 bg-white dark:bg-black sm:items-start">
            <a href="/" className="flex justify-center items-center w-full font-medium text-zinc-950 dark:text-zinc-50" >
              <Image src="/sechunt.png" alt="SecHunt" width={200} height={100} />
            </a>
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
