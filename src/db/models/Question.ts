import { Schema, model, models, Types } from "mongoose";

export interface OptionType {
  option: String;
}

export interface QuestionType {
  question: String;
  question_for_friend: String;
  options: OptionType[];
}

const OptionSchema = new Schema<OptionType>(
  {
    option: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

const QuestionSchema = new Schema<QuestionType>(
  {
    question: {
      type: String,
      required: true,
    },
    question_for_friend: {
      type: String,
      required: true,
    },
    options: [OptionSchema],
  },
  { timestamps: true }
);

const Question = models.Question || model<QuestionType>("Question", QuestionSchema);

export default Question;
