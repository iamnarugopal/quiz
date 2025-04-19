import { Schema, model, models, Types } from "mongoose";

export interface QuestionType {
  question: string;
  question_for_participant: string;
}

const QuestionSchema = new Schema<QuestionType>(
  {
    question: {
      type: String,
      required: true,
    },
    question_for_participant: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

const Question =
  models.Question || model<QuestionType>("Question", QuestionSchema);

export default Question;
