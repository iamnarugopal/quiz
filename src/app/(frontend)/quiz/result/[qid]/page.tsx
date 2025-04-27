import React from "react";
import { Metadata } from "next";
import QuizResultPage from "@/components/templates/quiz/QuizResultPage";

interface Props {
  params: Promise<{ qid: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { qid } = await params;
  return {
    title: "Your Quiz Result",
    description: "FunQuiz",
    alternates: {
      canonical: `/quiz/result/${qid}`,
    },
  };
}

const QuizScore: React.FC = () => {
  return <QuizResultPage />;
};

export default QuizScore;
