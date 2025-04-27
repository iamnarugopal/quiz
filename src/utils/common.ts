export function getScoreColor(
  obtainedScore: number,
  totalScore: number
): string {
  if (totalScore <= 0) return "bg-gray-400"; // fallback

  const percentage = (obtainedScore / totalScore) * 100;

  if (percentage < 40) {
    return "text-red-500";
  } else if (percentage >= 40 && percentage <= 80) {
    return "text-yellow-400";
  } else if (percentage > 80) {
    return "text-green-500";
  } else {
    return "text-gray-400"; // extra safety
  }
}
