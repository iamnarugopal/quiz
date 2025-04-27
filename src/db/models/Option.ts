import { Schema, model, models } from "mongoose";

export interface OptionType {
  question_id: Schema.Types.ObjectId;
  option: string;
}

const OptionSchema = new Schema<OptionType>(
  {
    question_id: {
      type: Schema.Types.ObjectId,
      required: true,
      ref: "Question",
    },
    option: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

const Option = models.Option || model<OptionType>("Option", OptionSchema);

export default Option;
