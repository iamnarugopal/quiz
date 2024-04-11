import { QuizListType } from "./Types";
import { Types } from "mongoose";

export function getScore(arr1: QuizListType[], arr2: QuizListType[]) {
  const matches: Map<Types.ObjectId, number> = new Map();
  if (Array.isArray(arr1)) {
    for (const item of arr1) {
      const questionId: Types.ObjectId = item.question_id;
      matches.set(questionId, (matches.get(questionId) || 0) + 1);
    }
  }

  let count: number = 0;
  if (Array.isArray(arr2)) {
    for (const item of arr2) {
      const questionId: Types.ObjectId = item.question_id!!;
      const selectedOptionId: Types.ObjectId = item.selected_option_id;
      if (
        matches.has(questionId) &&
        matches.get(questionId)! > 0 &&
        selectedOptionId === item.selected_option_id
      ) {
        matches.set(questionId, matches.get(questionId)! - 1);
        count++;
      }
    }
  }

  const totalQuestions: number = arr1.length;

  return {
    totalQuestions,
    totalRightAnswers: count,
    percentage: count > 0 ? Math.round((count / totalQuestions) * 100) : 0,
  };
}
