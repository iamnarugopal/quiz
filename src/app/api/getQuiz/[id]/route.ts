import dbConnect from "@/db/db";
import CreatedQuiz from "@/db/models/CreatedQuiz";

export interface paramsType {
  id: string;
}

export async function GET(
  request: Request,
  { params }: { params: paramsType }
) {
  try {
    await dbConnect();
    const quizData = await CreatedQuiz.findById(params.id).populate({
      path: "questionValues",
      populate: {
        path: "question_id",
      },
    });
    const resData = {
      data: quizData,
      status: 1,
      message: "Success",
    };
    return Response.json(resData, { status: 200 });
  } catch (err) {
    console.log(err);
    const resData = {
      status: 0,
      message: err,
    };
    return Response.json(resData, { status: 500 });
  }
}
