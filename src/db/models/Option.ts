import { Schema, model, models, Types } from "mongoose";

export interface OptionItemType {
  option_value: string;
}

export interface OptionType {
  question_id: Types.ObjectId;
  option_values: OptionItemType[];
}

const OptionItemSchema = new Schema<OptionItemType>(
  {
    option_value: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

const OptionSchema = new Schema<OptionType>(
  {
    question_id: {
      type: Schema.Types.ObjectId,
      required: true,
      ref: "Question",
    },
    option_values: [
      {
        type: OptionItemSchema,
        required: true,
      },
    ],
  },
  { timestamps: true }
);

const OptionItem =
  models.OptionItem || model<OptionItemType>("OptionItem", OptionItemSchema);
const Option = models.Option || model<OptionType>("Option", OptionSchema);

export { OptionItem };
export default Option;
