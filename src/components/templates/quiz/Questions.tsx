"use client";
import React, { useEffect } from "react";
import { useFormContext } from "react-hook-form";
import { FaCircleCheck } from "react-icons/fa6";

interface QuestionsProps {
  question: string;
  options: OptionProps[];
}

interface FormInputs {
  option: string;
}

const Questions: React.FC<QuestionsProps> = ({ options, question = "" }) => {
  const {
    register,
    formState: { errors },
  } = useFormContext<FormInputs>();

  return (
    <div className="">
      <h4 className="text-2xl font-semibold mb-3">{question}</h4>
      <div className="grid grid-cols-2 gap-4">
        {options?.map((option, index) => (
          <div className="relative" key={index}>
            <input
              className="peer hidden"
              type="radio"
              defaultValue={option?._id}
              id={`option_id_${index}`}
              {...register("option", {
                required: "Select atleast one option",
              })}
            />
            <label
              className="border-2 cursor-pointer rounded-lg p-4 peer-checked:border-rose-400 block w-full"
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

      {errors?.option && (
        <div className="form-error">{errors?.option?.message}</div>
      )}
    </div>
  );
};

export default Questions;
