import { Outfit } from "next/font/google";
import "@/styles/globals.css";
import type { Metadata } from "next";

const outfit = Outfit({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "FunQuiz",
  description: "FunQuiz",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${outfit.className} antialiased bg-slate-100`}>{children}</body>
    </html>
  );
}
