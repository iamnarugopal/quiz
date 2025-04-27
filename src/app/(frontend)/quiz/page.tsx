import React, { Suspense } from "react";
import { Metadata } from "next";
import QuizPage from "@/components/templates/quiz/QuizPage";

export const metadata: Metadata = {
  title: "Build Your Quiz",
  description: "FunQuiz",
  alternates: {
    canonical: "/quiz",
  },
};

const Quiz = () => {
  return (
    <>
      <Suspense>
        <QuizPage />
      </Suspense>
    </>
  );
};

export default Quiz;
