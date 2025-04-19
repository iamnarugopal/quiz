import dbConnect from "@/db/db";
import SubmittedQuiz from "@/db/models/SubmittedQuiz";
import CreatedQuiz from "@/db/models/CreatedQuiz";
import { NextRequest, NextResponse } from "next/server";
import { getScore } from "@/utils/common";
import { Types } from "mongoose";

export async function GET(request: NextRequest) {
  try {
    await dbConnect();
    const url = new URL(request.url);
    const searchParams = url.searchParams;
    const sid = searchParams.get("sid");
    // const sid = searchParams.get("sid");

    if (!sid || !Types.ObjectId.isValid(sid)) {
      return Response.json(
        { status: false, message: "Invalid quiz ID" },
        { status: 400 }
      );
    }

    const submitted_quiz_data = await SubmittedQuiz.findById(sid)
      .populate("question_values.question_id", "question")
      .populate("question_values.selected_option_id", "option");

    const created_quiz_data = await CreatedQuiz.findById(
      submitted_quiz_data?.quiz_id
    )
      .populate("question_values.question_id", "question")
      .populate("question_values.selected_option_id", "option");

    // ✅ Step 1: Total number of questions
    const total_score = created_quiz_data?.question_values?.length || 0;

    // ✅ Step 2: Prepare submitted data with correctness
    let obtained_score = 0;

    const updated_question_values = submitted_quiz_data?.question_values.map(
      (submittedQ: any) => {
        const correctQ = created_quiz_data.question_values.find(
          (q: any) =>
            q?.question_id?._id?.toString() ===
            submittedQ?.question_id?._id?.toString()
        );

        const is_correct =
          correctQ &&
          correctQ?.selected_option_id?._id?.toString() ===
            submittedQ?.selected_option_id?._id?.toString();

        if (is_correct) obtained_score++;

        return {
          ...submittedQ.toObject(),
          is_correct,
          correct_answer: correctQ?.selected_option_id || null,
        };
      }
    );

    // ✅ Final Response
    const resData = {
      data: {
        submitted_quiz_data: {
          ...submitted_quiz_data.toObject(),
          question_values: updated_question_values,
          total_score,
          obtained_score,
        },
        created_quiz_data,
      },
      status: true,
      message: "Success",
    };

    return Response.json(resData, { status: 200 });
  } catch (err) {
    console.log(err);
    const resData = {
      status: false,
      message: err,
    };
    return Response.json(resData, { status: 500 });
  }
}
