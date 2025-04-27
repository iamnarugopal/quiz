import { Outfit } from "next/font/google";
import type { Metadata } from "next";
import { ToastContainer } from "react-toastify";
import "@/styles/global.css";

const outfit = Outfit({
  subsets: ["latin"],
});

const WEBURL = process.env.WEBSITE_URL || "https://narugopal-funquiz.vercel.app/";

export const metadata: Metadata = {
  title: "FunQuiz - Create and Share Fun Quizzes",
  description:
    "Make quizzes, share them with friends, and see who scores the best! Create your own challenge now.",
  metadataBase: new URL(WEBURL),
  openGraph: {
    siteName: "FunQuiz",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    site: "@iamnarugopal",
  },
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
