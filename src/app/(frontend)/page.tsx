import { Button } from "@/components/ui/button";
import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import React from "react";

export const metadata: Metadata = {
  title: "Create Your Quiz",
  description: "FunQuiz",
  alternates: {
    canonical: "/",
  },
};

const Home = () => {
  return (
    <>
      <section className="py-4 lg:py-8">
        <div className="container">
          <div className="md:w-[550px] lg:w-[600px] mx-auto">
            <div className="">
              <div className="bg-white p-5 lg:p-7 shadow rounded-lg text-center">
                <div className="mb-5">
                  <Image
                    src="/images/home_img.png"
                    width={500}
                    height={357}
                    alt="Home Banner"
                    className="mx-auto"
                    priority
                  />
                </div>
                <div>
                  <h1 className="text-4xl mb-5 font-bold sm:font-medium ">
                    <span className="text-5xl mb-3 block sm:inline sm:text-3xl">
                      🏆
                    </span>
                    Test Your Bond Challenge
                    <span className="hidden sm:inline ">🏆</span>
                  </h1>
                  <Button
                    asChild
                    className="uppercase text-md w-full sm:w-auto sm:px-20 sm:h-auto sm:py-3"
                    variant={"destructive"}
                    size={"lg"}
                  >
                    <Link href="/quiz">Start !</Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
