import dbConnect from "@/db/db";
import CreatedQuiz from "@/db/models/CreatedQuiz";

export async function POST(request: Request) {
  try {
    await dbConnect();
    const body = await request.json();
    const { creator_name, question_values } = body;
    const newCreateQuiz = new CreatedQuiz({
      creator_name,
      question_values,
    });
    await newCreateQuiz.save();
    const resData = {
      data: newCreateQuiz,
      status: 1,
      message: "Quiz has been created",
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
