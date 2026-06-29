import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";

const inter = Inter({ subsets: ["latin", "cyrillic"] });

export const metadata: Metadata = {
  title: "Номын Сан",
  description: "Шилдэг номуудын цуглуулга",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="mn">
      <body className={`${inter.className} bg-gray-50 text-gray-900`}>
        {/* Толгой хэсэг буюу цэс энд гарна */}
        <Header />

        {/* Үндсэн хуудсууд энд гарна */}
        <main className="min-h-screen">{children}</main>
      </body>
    </html>
  );
}
