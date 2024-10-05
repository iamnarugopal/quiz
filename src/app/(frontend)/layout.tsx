import React from "react";
import Header from "@/components/common/header";
import Footer from "@/components/common/footer";

const layout: React.FC<{
  children: React.ReactNode;
}> = ({ children }) => {
  return (
    <>
      <div className="flex flex-col min-h-svh">
        <Header />
        <main className="grow bg-slate-200">{children}</main>
        <Footer />
      </div>
    </>
  );
};

export default layout;
