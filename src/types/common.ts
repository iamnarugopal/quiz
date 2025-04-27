interface OptionProps {
  _id: string;
  option: string;
}

interface QuestionsProps {
  _id: string;
  question: string;
}

interface QuizProps extends QuestionsProps {
  options: OptionProps[];
}
