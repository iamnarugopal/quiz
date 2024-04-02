import { Schema, model, models, Types } from "mongoose";

export interface OptionType {
  question_id: Types.ObjectId;
  option_value: string;
}

const OptionSchema = new Schema<OptionType>(
  {
    question_id: {
      type: Schema.Types.ObjectId,
      required: true,
      ref: "Question",
    },
    option_value: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

const Option = models.Option || model<OptionType>("Option", OptionSchema);

export default Option;
