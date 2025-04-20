import { Outfit } from "next/font/google";
import type { Metadata } from "next";
import { ToastContainer } from "react-toastify";
import "@/styles/globals.css";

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
      <body className={`${outfit.className} antialiased bg-slate-100`}>
        {children}
        <ToastContainer />
      </body>
    </html>
  );
}
