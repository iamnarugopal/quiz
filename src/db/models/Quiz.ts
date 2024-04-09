import { Schema, model, models, Types } from "mongoose";

export interface OptionType {
  option: String;
}

export interface QuizType {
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

const QuizSchema = new Schema<QuizType>(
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

const Quiz = models.Quiz || model<QuizType>("Quiz", QuizSchema);

export default Quiz;
