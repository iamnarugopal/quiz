import { Schema, model, models } from "mongoose";

export interface QuestionType {
  question: string;
  question_for_friend: string;
}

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
  },
  { timestamps: true }
);

const Question =
  models.Question || model<QuestionType>("Question", QuestionSchema);

export default Question;
