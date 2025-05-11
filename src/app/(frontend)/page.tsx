import HomePage from "@/components/templates/home/HomePage";
import { Metadata } from "next";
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
      <HomePage />
    </>
  );
};

export default Home;
