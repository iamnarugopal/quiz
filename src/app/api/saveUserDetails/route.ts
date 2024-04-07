import dbConnect from "@/db/db";
import Quiz from "@/db/models/Quiz";

export async function POST(request: Request) {
  try {
    await dbConnect();
    const body = await request.json();
    const newQuiz = new Quiz(body);
    await newQuiz.save();
    const resData = {
      data: newQuiz,
      status: 1,
      message: "Quiz is created",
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
