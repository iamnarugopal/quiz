"use client";
import React, { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { getScoreColor } from "@/utils/common";
import Loader from "@/components/ui/loader";

const QuizResultPage = () => {
  const router = useRouter();
  const params = useParams();
  const [quizData, setQuizData] = useState();
  const [isLoaded, setIsLoaded] = useState(false);

  const fetchData = async () => {
    try {
      setIsLoaded(false);
      let res = await fetch(`/api/participant-quiz-detail?sid=${params?.qid}`);
      let data = await res.json();
      if (data?.status) {
        setQuizData(data?.data);
      } else {
        toast.error("Quiz not found!");
        router.push("/quiz");
      }
      setIsLoaded(true);
    } catch (err) {
      console.log(err);
    }
  };

  const reattempt = () => {
    router.push(`/quiz?qid=${(quizData as any)?.created_quiz_data?._id}`);
  };

  const createQuiz = () => {
    router.push("/quiz");
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <section className="py-4">
      <div className="container mx-auto px-3">
        <div className="">
          <div className="md:w-[550px] lg:w-[600px] mx-auto">
            <div className="bg-white p-3 lg:p-7 shadow rounded-lg  text-center">
              <h1 className="text-2xl font-semibold mb-3">Result</h1>
              <div>
                {isLoaded ? (
                  <>
                    {quizData ? (
                      <div
                        className={`font-bold text-5xl ${getScoreColor(
                          (quizData as any)?.submitted_quiz_data
                            ?.obtained_score,
                          (quizData as any)?.submitted_quiz_data?.total_score
                        )}`}
                      >
                        {(quizData as any)?.submitted_quiz_data?.obtained_score}
                        /{(quizData as any)?.submitted_quiz_data?.total_score}
                      </div>
                    ) : (
                      <div className="font-bold text-5xl">0</div>
                    )}
                  </>
                ) : (
                  <Loader />
                )}
              </div>
            </div>

            <div className="bg-white p-3 lg:p-7 shadow rounded-lg mt-4">
              <h1 className="text-2xl font-semibold mb-3 text-center">
                Create your own quiz
              </h1>

              <div className="text-center flex gap-2 justify-center">
                <Button
                  className="uppercase px-10"
                  size={"lg"}
                  variant={"destructive"}
                  onClick={createQuiz}
                >
                  Create you quiz
                </Button>
                <Button
                  className="uppercase px-10"
                  size={"lg"}
                  onClick={reattempt}
                >
                  Reattempt
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default QuizResultPage;
