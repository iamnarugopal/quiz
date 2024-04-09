import dbConnect from "@/db/db";
import Quiz from "@/db/models/Quiz";
import { NextRequest } from "next/server";

export async function GET(request: NextRequest) {
  try {
    await dbConnect();
    const dataList = await Quiz.find();
    const resData = {
      data: dataList,
      status: 1,
      message: "success",
    };
    return Response.json(resData, { status: 200 });
  } catch (err: any) {
    const resData = {
      status: 0,
      message: err,
    };
    console.log(err);
    return Response.json(resData, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    await dbConnect();
    const body = await request.json();
    const { question, question_for_friend, options } = body;
    const newQuiz = new Quiz({
      question,
      question_for_friend,
      options: options.map((option: string) => ({
        option,
      })),
    });
    await newQuiz.save();
    const resData = {
      data: newQuiz,
      status: 1,
      message: "Option is created",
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
