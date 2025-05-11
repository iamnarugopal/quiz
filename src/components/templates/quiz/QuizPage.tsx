"use client";
import React, { useEffect, useState } from "react";
import Overview from "@/components/templates/quiz/Overview";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FormProvider, SubmitHandler, useForm } from "react-hook-form";
import Questions from "@/components/templates/quiz/Questions";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "react-toastify";
import ParticipantOverview from "./ParticipantOverview";
import Loader from "@/components/ui/loader";

interface FormInputs {
  creator_name: string;
  question_values: {
    question_id: string;
    selected_option_id: string;
  }[];
}

const QuizPage = () => {
  const methods = useForm<FormInputs>({
    defaultValues: {
      question_values: [
        {
          question_id: "",
          selected_option_id: "",
        },
      ],
    },
  });
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = methods;
  const router = useRouter();
  const searchParams = useSearchParams();
  const QID = searchParams.get("qid");
  const [isNameFilled, setIsNameFilled] = useState(false);
  const [questions, setQuestions] = useState<QuizProps[] | []>([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [quizData, setQuizData] = useState({
    creatorName: "",
    totalQuestion: 0,
  });
  const [isLoaded, setIsLoaded] = useState(false);

  const fetchData = async () => {
    try {
      setIsLoaded(false);
      let res = await fetch("/api/quiz-list");
      let data = await res.json();
      if (data?.status) {
        setQuestions(data?.data?.question_list);
      } else {
        throw new Error(data?.message);
      }
      setIsLoaded(true);
    } catch (err) {
      console.log(err);
      toast.error((err as any)?.message || "Something went wrong!");
      router.push("/");
    }
  };

  const fetchParticipantData = async () => {
    try {
      setIsLoaded(false);
      let res = await fetch(`/api/participant-quiz-list?qid=${QID}`);
      let data = await res.json();
      if (data?.status) {
        setQuizData({
          creatorName: data?.data?.quiz_data?.creator_name,
          totalQuestion: data?.data?.quiz_data?.question_values?.length,
        });
        setQuestions(data?.data?.quiz_data?.question_values);
      } else {
        throw new Error(data?.message || "Something went wrong!");
      }
      setIsLoaded(true);
    } catch (err) {
      console.log(err);
      toast.error((err as any)?.message || "Something went wrong!");
      router.push("/quiz");
    }
  };

  const onSubmit: SubmitHandler<FormInputs> = async (data) => {
    try {
      if (!isNameFilled) {
        if (!data?.creator_name) {
          return;
        }
        setIsNameFilled(true);
        return;
      }

      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion((prev) => prev + 1);
      } else {
        const allData = methods.getValues();

        if (QID) {
          const body = {
            participant_name: allData?.creator_name,
            quiz_id: QID,
            question_values: allData?.question_values,
          };
          let res = await fetch("/api/submit-quiz", {
            method: "POST",
            body: JSON.stringify(body),
          });
          let data = await res.json();
          if (data?.status) {
            toast.success(data?.message);
            localStorage.removeItem("QUIZ_ID");
            localStorage.setItem("SUBMITTED_QUIZ_ID", data?.data?._id);
            router.push(`/quiz/result/${data?.data?._id}`);
          }
        } else {
          let res = await fetch("/api/create-quiz", {
            method: "POST",
            body: JSON.stringify(allData),
          });
          let data = await res.json();
          if (data?.status) {
            toast.success(data?.message);
            localStorage.removeItem("SUBMITTED_QUIZ_ID");
            localStorage.setItem("QUIZ_ID", data?.data?._id);
            router.push(`/quiz/${data?.data?._id}`);
          }
        }
      }
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    if (QID) {
      fetchParticipantData();
    } else {
      fetchData();
    }
  }, [QID]);

  return (
    <>
      <section className="py-4">
        <div className="container mx-auto px-3">
          <div className="">
            <div className="md:w-[550px] lg:w-[600px] mx-auto">
              <div className="bg-white p-3 lg:p-7 shadow rounded-lg">
                {(QID && !isLoaded) || !isLoaded ? (
                  <Loader />
                ) : (
                  <FormProvider {...methods}>
                    <form onSubmit={handleSubmit(onSubmit)}>
                      {isNameFilled ? (
                        <Questions
                          totalQuestionCount={questions?.length}
                          currentQuestion={currentQuestion}
                          questionId={
                            QID
                              ? (questions as any)?.[currentQuestion]
                                  ?.question_id?._id
                              : questions?.[currentQuestion]?._id
                          }
                          question={
                            QID
                              ? (questions as any)?.[currentQuestion]
                                  ?.question_id?.question_for_participant
                              : questions?.[currentQuestion]?.question
                          }
                          options={questions?.[currentQuestion]?.options}
                        />
                      ) : (
                        <div>
                          {quizData?.creatorName ? (
                            <ParticipantOverview
                              creatorName={quizData?.creatorName}
                              totalQuestion={quizData?.totalQuestion}
                            />
                          ) : (
                            <Overview totalQuestion={questions?.length} />
                          )}
                          <div>
                            <Input
                              className=""
                              placeholder="Enter your name"
                              {...register("creator_name", {
                                required: "Name is required",
                              })}
                            />
                            {errors?.creator_name && (
                              <div className="form-error">
                                {errors?.creator_name?.message}
                              </div>
                            )}
                          </div>
                        </div>
                      )}

                      <div className="text-center mt-4">
                        <Button
                          className="uppercase text-md px-10"
                          variant={"destructive"}
                          size={"lg"}
                          type="submit"
                        >
                          {!isNameFilled
                            ? "Start!"
                            : currentQuestion === questions.length - 1
                            ? "Finish"
                            : "Next"}
                        </Button>
                      </div>
                    </form>
                  </FormProvider>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default QuizPage;
