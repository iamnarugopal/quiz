"use client";
import React, { useEffect } from "react";
import { useFormContext } from "react-hook-form";
import { FaCircleCheck } from "react-icons/fa6";
import StepsUi from "./StepsUi";

interface QuestionsProps {
  totalQuestionCount:number;
  currentQuestion: number;
  question: string;
  questionId: string;
  options: OptionProps[];
}

interface FormInputs {
  question_values: {
    question_id: string;
    selected_option_id: string;
  }[];
}

const Questions: React.FC<QuestionsProps> = ({
  totalQuestionCount,
  currentQuestion,
  options,
  questionId,
  question = "",
}) => {
  const {
    register,
    setValue,
    formState: { errors },
  } = useFormContext<FormInputs>();

  useEffect(() => {
    setValue(`question_values.${currentQuestion}.selected_option_id`, "");
    if (questionId) {
      setValue(`question_values.${currentQuestion}.question_id`, questionId);
    }
  }, [questionId, currentQuestion, setValue]);

  return (
    <div className="">
      <div className="mb-4">
        <h4 className="text-2xl font-semibold mb-3">{question}</h4>

        <StepsUi activeStep={currentQuestion + 1} totalSteps={totalQuestionCount} />

        <input
          type="hidden"
          value={questionId}
          {...register(`question_values.${currentQuestion}.question_id`, {
            required: true,
          })}
        />
      </div>
      <div className="grid grid-cols-2 gap-4">
        {options?.map((option, index) => (
          <div className="relative" key={index}>
            <input
              className="peer hidden"
              type="radio"
              defaultValue={option?._id}
              id={`option_id_${index}`}
              {...register(
                `question_values.${currentQuestion}.selected_option_id`,
                {
                  required: "Select atleast one option",
                }
              )}
            />
            <label
              className="border-2 cursor-pointer rounded-lg p-4 peer-checked:border-rose-400 hover:border-rose-400 block w-full"
              htmlFor={`option_id_${index}`}
            >
              {option?.option}
            </label>
            <div className="absolute top-5 right-5 text-xl text-rose-400 hidden peer-checked:block">
              <FaCircleCheck />
            </div>
          </div>
        ))}
      </div>

      {errors?.question_values?.[currentQuestion]?.selected_option_id && (
        <div className="form-error">
          {
            errors?.question_values?.[currentQuestion]?.selected_option_id
              ?.message
          }
        </div>
      )}
    </div>
  );
};

export default Questions;
