import { Schema, model, models, Types } from "mongoose";

export interface QuizValuesType {
  question_id: Types.ObjectId;
  selected_option_id: Types.ObjectId;
}

export interface CreateQuizType {
  name: String;
  questionValues: QuizValuesType[];
}

const CreatedQuizSchema = new Schema<CreateQuizType>(
  {
    name: {
      type: String,
      required: true,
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

const CreatedQuiz = models.CreatedQuiz || model<CreateQuizType>("CreatedQuiz", CreatedQuizSchema);

export default CreatedQuiz;
