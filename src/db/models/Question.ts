import mongoose, { Document, Schema, model, models } from "mongoose";

export interface QuestionType extends Document {
  question: string;
  question_for_friend: string;
}

const QuestionSchema: Schema = new Schema(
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
