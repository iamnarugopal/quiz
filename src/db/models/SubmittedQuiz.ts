import { Schema, model, models, Types } from "mongoose";

export interface QuizValuesType {
  question_id: Types.ObjectId;
  selected_option_id: Types.ObjectId;
}

export interface SubmittedQuizType {
  name: String;
  quiz_id: Types.ObjectId;
  questionValues: QuizValuesType[];
}

const SubmittedQuizSchema = new Schema<SubmittedQuizType>(
  {
    name: {
      type: String,
      required: true,
    },
    quiz_id: {
      type: Schema.Types.ObjectId,
      required: true,
      ref: "CreatedQuiz",
    },
    questionValues: [
      {
        question_id: {
          type: Schema.Types.ObjectId,
          required: true,
          ref: "Question",
        },
        selected_option_id: {
          type: Schema.Types.ObjectId,
          required: true,
          ref: "Question.options",
        },
      },
    ],
  },
  { timestamps: true }
);

const SubmittedQuiz =
  models.SubmittedQuiz ||
  model<SubmittedQuizType>("SubmittedQuiz", SubmittedQuizSchema);

export default SubmittedQuiz;
