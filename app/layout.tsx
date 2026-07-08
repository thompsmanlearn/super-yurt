import type { Metadata } from "next";
import "./globals.css";
import Header from "./components/Header";

export const metadata: Metadata = {
  title: "Super Yurt — Off-Grid Living Field Guides",
  description: "Practical field guides for off-grid yurt living: waste & water management, off-grid power, and more.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-[#f5f0e8] text-[#3d2b1f]">
        <Header />
        <main className="flex-1">{children}</main>
        <footer className="bg-[#3d2b1f] text-[#d4b483] text-xs text-center py-4 tracking-wide">
          Super Yurt — Off-Grid Living Field Guides
        </footer>
      </body>
    </html>
  );
}
