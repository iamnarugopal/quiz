import dbConnect from "@/db/db";
import SubmittedQuiz from "@/db/models/SubmittedQuiz";

export async function POST(request: Request) {
  try {
    await dbConnect();
    const body = await request.json();
    const { participant_name, quiz_id, question_values } = body;
    const submittedQuiz = new SubmittedQuiz({
      participant_name,
      quiz_id,
      question_values,
    });
    await submittedQuiz.save();
    const resData = {
      data: submittedQuiz,
      status: 1,
      message: "Quiz has been submitted",
    };

    return Response.json(resData, { status: 200 });
  } catch (err) {
    const resData = {
      status: 0,
      message: err,
    };
    return Response.json(resData, { status: 500 });
  }
}
