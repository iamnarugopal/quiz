import mongoose, { Document, Schema, model, models } from "mongoose";

export interface OptionType extends Document {
  question_id: string;
  option_value: string;
}

const OptionSchema: Schema = new Schema(
  {
    question_id: {
      type: Schema.Types.ObjectId,
      required: true,
      ref: "Question",
    },
    option_value: [
      {
        type: String,
        required: true,
      },
    ],
  },
  { timestamps: true }
);

const Option = models.Option || model<OptionType>("Option", OptionSchema);

export default Option;
