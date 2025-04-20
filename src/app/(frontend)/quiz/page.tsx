"use client";
import React, { useEffect, useState } from "react";
import Overview from "@/components/templates/quiz/Overview";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FormProvider, SubmitHandler, useForm } from "react-hook-form";
import Questions from "@/components/templates/quiz/Questions";

interface FormInputs {
  name: string;
}

const Quiz = () => {
  const methods = useForm<FormInputs>();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = methods;

  const [isNameFilled, setIsNameFilled] = useState(false);
  const [questions, setQuestions] = useState<QuizProps[] | []>([]);
  const [activeQuestion, setActiveQuestion] = useState(0);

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

  const onSubmit: SubmitHandler<FormInputs> = (data) => {
    try {
      if (!data?.name) {
        return;
      }
      setIsNameFilled(true);
      setActiveQuestion((prev) => prev + 1);
      console.log(data);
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
                        question={questions?.[activeQuestion]?.question}
                        options={questions?.[activeQuestion]?.options}
                      />
                    ) : (
                      <div>
                        <Overview />
                        <div>
                          <Input
                            className=""
                            placeholder="Enter your name"
                            {...register("name", {
                              required: "Name is required",
                            })}
                          />
                          {errors?.name && (
                            <div className="form-error">
                              {errors?.name?.message}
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
                        Start !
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
