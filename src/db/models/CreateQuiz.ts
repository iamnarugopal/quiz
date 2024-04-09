import { Schema, model, models, Types } from "mongoose";

export interface QuizValuesType {
  question_id: Types.ObjectId;
  answer_id: Types.ObjectId;
}

export interface CreateQuizType {
  name: String;
  questionValues: QuizValuesType[];
}

const QuizSchema = new Schema<CreateQuizType>(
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
          ref: "Quiz",
        },
        answer_id: {
          type: Schema.Types.ObjectId,
          required: true,
          ref: "Quiz.options",
        },
      },
    ],
  },
  { timestamps: true }
);

const CreateQuiz = models.CreateQuiz || model<CreateQuizType>("CreateQuiz", QuizSchema);

export default CreateQuiz;
