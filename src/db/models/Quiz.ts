import { Schema, model, models, Types } from "mongoose";

export interface QuizItemType {
  question_id: Types.ObjectId;
  answer_id: Types.ObjectId;
}

export interface QuizType {
  name: String;
  questionValues: QuizItemType[];
}

const QuizItemSchema = new Schema<QuizItemType>(
  {
    question_id: {
      type: Schema.Types.ObjectId,
      required: true,
      ref: "Question",
    },
    answer_id: {
      type: Schema.Types.ObjectId,
      required: true,
      ref: "OptionItem",
    },
  },
  { timestamps: true }
);

const QuizSchema = new Schema<QuizType>(
  {
    name: {
      type: String,
      required: true,
    },
    questionValues: [QuizItemSchema],
  },
  { timestamps: true }
);


const Quiz = models.Quiz || model<QuizType>("Quiz", QuizSchema);

export default Quiz;
