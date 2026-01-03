import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import ClientLayout from "../components/ClientLayout";
import GameProvider from "../components/GameProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "MY CHESS COACH",
  description: "Personal chess coach with analysis, recommendations, and chat.",
};

export default function RootLayout() {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <header className="w-full bg-gradient-to-r from-green-dark via-[#0d4533] to-green-dark border-b-2 border-green shadow-lg">
          <div className="max-w-7xl mx-auto px-6 py-5">
            <div className="flex items-center gap-3">
              <div className="text-4xl animate-pulse">♔</div>
              <div className="flex flex-col">
                <h1 className="text-3xl font-bold tracking-wide text-green-light drop-shadow-lg">
                  MY CHESS COACH
                </h1>
                <p className="text-sm text-green-light/70 tracking-wider mt-0.5">
                  AI-Powered Chess Analysis & Training
                </p>
              </div>
            </div>
          </div>
        </header>
        <main className="px-4 py-6">
          <GameProvider>
            <ClientLayout />
          </GameProvider>
        </main>
      </body>
    </html>
  );
}
