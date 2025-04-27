import React from "react";
import QuizDetailPage from "@/components/templates/quiz/QuizDetailPage";
import { Metadata } from "next";

interface Props {
  params: Promise<{ qid: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { qid } = await params;
  return {
    title: "Leaderboard & Share",
    description: "FunQuiz",
    alternates: {
      canonical: `/quiz/${qid}`,
    },
  };
}

const QuizScore: React.FC = () => {
  return <QuizDetailPage />;
};

export default QuizScore;
