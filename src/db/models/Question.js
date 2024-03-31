import mongoose from "mongoose";

const { Schema } = mongoose;

const QuestionSchema = new Schema(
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

export default mongoose.model.Question ||
  mongoose.model("Question", QuestionSchema);
