import dbConnect from "@/db/db";
import CreateQuiz from "@/db/models/CreateQuiz";
import { NextRequest } from "next/server";

export async function GET(request: NextRequest) {
  try {
    await dbConnect();
    const dataList = await CreateQuiz.find().populate({
      path: "questionValues.question_id",
    }).select('name answer_id');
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
    const { name, questionValues } = body;
    const newCreateQuiz = new CreateQuiz({
      name,
      questionValues,
    });
    await newCreateQuiz.save();
    const resData = {
      data: newCreateQuiz,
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
