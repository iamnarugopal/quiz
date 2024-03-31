import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const Main = () => {
  return (
    <section className="py-4">
      <div className="container mx-auto px-3">
        <div className="flex justify-center">
          <div className="md:w-2/3 lg:w-1/2">
            <div className="bg-white p-3 lg:p-7 shadow rounded-lg text-center">
              <div className="mb-5">
                <Image
                  src="/images/home_img.png"
                  width={500}
                  height={500}
                  alt="Home"
                  className="mx-auto"
                />
              </div>
              <div>
                <h1 className="text-xl sm:text-3xl mb-5">🏆Test Your Bond Challenge🏆</h1>
                <Button
                  asChild
                  className="uppercase text-md px-10"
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
  );
};

export default Main;
