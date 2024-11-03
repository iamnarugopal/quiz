import { Types } from "mongoose";
export interface QuizListType {
  question_id: Types.ObjectId;
  selected_option_id: Types.ObjectId;
  _id: Types.ObjectId;
}
