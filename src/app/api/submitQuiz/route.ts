import dbConnect from "@/db/db";
import SubmittedQuiz from "@/db/models/SubmittedQuiz";

export async function POST(request: Request) {
  try {
    await dbConnect();
    const body = await request.json();
    const { name, quiz_id, questionValues } = body;
    const submittedQuiz = new SubmittedQuiz({
      name,
      quiz_id,
      questionValues,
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
