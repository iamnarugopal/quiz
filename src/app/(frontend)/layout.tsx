import React from "react";
import Header from "@/components/common/header";
import Footer from "@/components/common/footer";

export default function FrontendLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <div className="flex flex-col min-h-svh">
        <Header />
        <main className="grow">{children}</main>
        <Footer />
      </div>
    </>
  );
}
