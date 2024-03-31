import mongoose from "mongoose";

const { Schema } = mongoose;

const OptionSchema = new Schema(
  {
    question_id: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: "questions",
    },
    option_value: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

// let Option;
// try {
//   Option = mongoose.model.Option;
// } catch (err) {
//   Option = mongoose.model("Option", OptionSchema);
// }

// export default Option;

const Option = mongoose.model.Option || mongoose.model("Option", OptionSchema);
export default Option
