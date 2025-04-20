import dbConnect from "@/db/db";
import CreatedQuiz from "@/db/models/CreatedQuiz";
import Option from "@/db/models/Option";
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

    let quiz_data = await CreatedQuiz.findById(qid)
      .select("creator_name")
      .populate({
        path: "question_values.question_id",
        select: "question_for_participant",
      })
      .select("-question_values.selected_option_id");

    quiz_data = quiz_data.toObject();
    // Check if question_values is populated and exists
    let updatedQuestions;
    if (quiz_data?.question_values) {
      updatedQuestions = await Promise.all(
        quiz_data.question_values.map(async (question: any) => {
          const options = await Option.find(
            { question_id: question?.question_id?._id },
            { option: 1 }
          );

          // Replace {name} in the question text
          const question_for_participant =
            question?.question_id?.question_for_participant?.replace(
              "{name}",
              quiz_data.creator_name
            );

          return {
            // ...question.toObject(),
            ...question,
            question_id: {
              ...question?.question_id,
              question_for_participant,
            },
            options,
          };
        })
      );
    }

    quiz_data.question_values = updatedQuestions;

    const resData = {
      data: {
        quiz_data,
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
