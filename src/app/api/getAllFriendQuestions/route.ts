import dbConnect from "@/db/db";
import Quiz from "@/db/models/Quiz";
import { NextRequest } from "next/server";

export async function GET(request: NextRequest) {
  try {
    await dbConnect();
    const url = request.nextUrl;
    const searchParams = url.searchParams;
    const quiz_id = searchParams.get("quiz_id");
    const dataList = await Quiz.findById(quiz_id).populate(
      "questionValues.question_id questionValues.answer_id"
    );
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
