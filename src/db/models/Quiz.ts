import { Schema, model, models, Types } from "mongoose";

export interface QuizItemType {
  ques_id: Types.ObjectId;
  ans_id: Types.ObjectId;
}

export interface QuizType {
  name: String;
  questionValues: QuizItemType[];
}

const QuizItemSchema = new Schema<QuizItemType>(
  {
    ques_id: {
      type: Schema.Types.ObjectId,
      required: true,
      ref: "Question",
    },
    ans_id: {
      type: Schema.Types.ObjectId,
      required: true,
      ref: "Option",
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
    questionValues: [
      {
        type: QuizItemSchema,
        required: true,
      },
    ],
  },
  { timestamps: true }
);

const Option = models.Option || model<QuizType>("Option", QuizSchema);

export default Option;
