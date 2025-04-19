import { Schema, model, models } from "mongoose";

export interface QuizValuesType {
  question_id: Schema.Types.ObjectId;
  selected_option_id: Schema.Types.ObjectId;
}

export interface CreateQuizType {
  creator_name: String;
  question_values: QuizValuesType[];
}

const CreatedQuizSchema = new Schema<CreateQuizType>(
  {
    creator_name: {
      type: String,
      required: true,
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

const CreatedQuiz = models.CreatedQuiz || model<CreateQuizType>("CreatedQuiz", CreatedQuizSchema);

export default CreatedQuiz;
