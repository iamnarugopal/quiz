"use client";
import React, { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Loader from "@/components/ui/loader";

const HomePage = () => {
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const isQuizExist = async () => {
    try {
      let QUIZ_ID = localStorage.getItem("QUIZ_ID");
      if (QUIZ_ID) {
        setIsLoading(true);
        let res = await fetch(`/api/creator-quiz-detail?qid=${QUIZ_ID}`);
        let data = await res.json();
        if (
          data?.status &&
          data?.data?.created_quiz_data?.question_values?.length
        ) {
          router.push(`/quiz/${data?.data?.created_quiz_data?._id}`);
          setIsLoading(false);
        } else {
          setIsLoading(false);
        }
        return;
      }
      let SUBMITTED_QUIZ_ID = localStorage.getItem("SUBMITTED_QUIZ_ID");
      if (SUBMITTED_QUIZ_ID) {
        setIsLoading(true);
        let res = await fetch(
          `/api/participant-quiz-detail?sid=${SUBMITTED_QUIZ_ID}`
        );
        let data = await res.json();
        if (
          data?.status &&
          data?.data?.submitted_quiz_data?.question_values?.length
        ) {
          router.push(`/quiz/result/${data?.data?.submitted_quiz_data?._id}`);
          setIsLoading(false);
        } else {
          setIsLoading(false);
        }
        return;
      }
      return;
    } catch (err) {
      console.log(err);
      setIsLoading(false);
    }
  };

  useEffect(() => {
    isQuizExist();
  }, []);

  return (
    <>
      {isLoading && (
        <div className="absolute inset-0 grid place-items-center text-white bg-black/80">
          <Loader />
        </div>
      )}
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

export default HomePage;
