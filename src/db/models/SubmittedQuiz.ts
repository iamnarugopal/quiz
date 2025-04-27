import { Schema, model, models, Types } from "mongoose";

export interface QuizValuesType {
  question_id: Schema.Types.ObjectId;
  selected_option_id: Schema.Types.ObjectId;
}

export interface SubmittedQuizType {
  participant_name: String;
  quiz_id: Schema.Types.ObjectId;
  question_values: QuizValuesType[];
}

const SubmittedQuizSchema = new Schema<SubmittedQuizType>(
  {
    participant_name: {
      type: String,
      required: true,
    },
    quiz_id: {
      type: Schema.Types.ObjectId,
      required: true,
      ref: "CreatedQuiz",
    },
    question_values: [
      {
        question_id: {
          type: Schema.Types.ObjectId,
          required: true,
          ref: "Question",
        },
        selected_option_id: {
          type: Schema.Types.ObjectId,
          required: true,
          ref: "Option",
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
