"use client";
import React, { useEffect, useState } from "react";
import Overview from "@/components/templates/quiz/Overview";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FormProvider, SubmitHandler, useForm } from "react-hook-form";
import Questions from "@/components/templates/quiz/Questions";
import { useRouter } from "next/navigation";

interface FormInputs {
  creator_name: string;
  question_values: {
    question_id: string;
    selected_option_id: string;
  }[];
}

const Quiz = () => {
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
  const [isNameFilled, setIsNameFilled] = useState(false);
  const [questions, setQuestions] = useState<QuizProps[] | []>([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);

  const fetchData = async () => {
    try {
      let res = await fetch("/api/quiz-list");
      let data = await res.json();
      if (data?.status) {
        setQuestions(data?.data?.question_list);
      }
    } catch (err) {
      console.log(err);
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

        let res = await fetch("/api/create-quiz", {
          method: "POST",
          body: JSON.stringify(allData),
        });
        let data = await res.json();
        if (data?.status) {
          router.push(`/quiz/${data?.data?._id}`);
        }
      }
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <>
      <section className="py-4">
        <div className="container mx-auto px-3">
          <div className="">
            <div className="md:w-[550px] lg:w-[600px] mx-auto">
              <div className="bg-white p-3 lg:p-7 shadow rounded-lg">
                <FormProvider {...methods}>
                  <form onSubmit={handleSubmit(onSubmit)}>
                    {isNameFilled ? (
                      <Questions
                        currentQuestion={currentQuestion}
                        questionId={questions?.[currentQuestion]?._id}
                        question={questions?.[currentQuestion]?.question}
                        options={questions?.[currentQuestion]?.options}
                      />
                    ) : (
                      <div>
                        <Overview />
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
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Quiz;
