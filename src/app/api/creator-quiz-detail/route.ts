import dbConnect from "@/db/db";
import CreatedQuiz from "@/db/models/CreatedQuiz";
import SubmittedQuiz from "@/db/models/SubmittedQuiz";
import { Types } from "mongoose";
import { NextRequest } from "next/server";

export async function GET(request: NextRequest) {
  try {
    await dbConnect();
    const url = new URL(request.url);
    const searchParams = url.searchParams;
    const qid = searchParams.get("qid");

    if (!qid || !Types.ObjectId.isValid(qid)) {
      return Response.json(
        { status: false, message: "Invalid quiz ID" },
        { status: 400 }
      );
    }

    const created_quiz_data = await CreatedQuiz.findById(qid)
      .populate("question_values.question_id", "question")
      .populate("question_values.selected_option_id", "option");

    if (!created_quiz_data) {
      const resData = {
        status: false,
        message: "Quiz not found",
      };
      return Response.json(resData, { status: 500 });
    }

    const submitted_quiz_data = await SubmittedQuiz.find({
      quiz_id: qid,
    })
      .sort({ createdAt: -1 })
      .populate("question_values.question_id", "question")
      .populate("question_values.selected_option_id", "option");

    // ✅ Step 1: Get Total Number of Questions
    const total_score = created_quiz_data?.question_values?.length || 0;

    // ✅ Step 2: Calculate Obtained Score
    const templist = submitted_quiz_data.map((submission: any) => {
      let obtained_score = 0;

      const updated_question_values = submission.question_values.map(
        (submittedQ: any) => {
          const correctQuestion = created_quiz_data.question_values.find(
            (q: any) =>
              q?.question_id?._id?.toString() ===
              submittedQ?.question_id?._id?.toString()
          );

          const is_correct =
            correctQuestion &&
            correctQuestion?.selected_option_id?._id?.toString() ===
              submittedQ?.selected_option_id?._id?.toString();

          if (is_correct) obtained_score++;

          return {
            ...submittedQ.toObject(),
            is_correct,
            correct_option: correctQuestion?.selected_option_id || null,
          };
        }
      );

      return {
        ...submission.toObject(),
        question_values: updated_question_values,
        total_score,
        obtained_score,
      };
    });

    const resData = {
      data: {
        created_quiz_data,
        submitted_quiz_data: templist,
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
