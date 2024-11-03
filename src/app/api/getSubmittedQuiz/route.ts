import dbConnect from "@/db/db";
import SubmittedQuiz from "@/db/models/SubmittedQuiz";
import CreatedQuiz from "@/db/models/CreatedQuiz";
import { NextRequest, NextResponse } from "next/server";
import { getScore } from "@/utils/common";

export async function GET(request: NextResponse<unknown>) {
  try {
    await dbConnect();
    const url = new URL(request.url);
    const searchParams = url.searchParams;
    const qid = searchParams.get("qid");
    const sid = searchParams.get("sid");

    const quizData1 = await CreatedQuiz.findById(qid);
    const quizData2 = await SubmittedQuiz.findById(sid);

    const { percentage, totalQuestions, totalRightAnswers } = getScore(
      quizData1,
      quizData2
    );
    console.log(percentage, totalQuestions, totalRightAnswers);

    const resData = {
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
