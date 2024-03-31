import dbConnect from "@/db/db";
import Question from "@/db/models/Question";

export async function GET(request: Request) {
  try {
    await dbConnect();
    const questions = await Question.find();
    const resData = {
      data: questions,
      status: 1,
      message: "success",
    };
    return Response.json(resData);
  } catch (err: any) {
    const resData = {
      status: 0,
      message: err,
    };
    return Response.json(resData, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    await dbConnect();
    const body = await request.json();
    const newQuestion = new Question(body);
    await newQuestion.save();
    const resData = {
      data: newQuestion,
      status: 1,
      message: "Question is created",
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
