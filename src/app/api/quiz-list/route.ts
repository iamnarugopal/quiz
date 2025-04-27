import dbConnect from "@/db/db";
import Option from "@/db/models/Option";
import Question from "@/db/models/Question";
import { NextRequest } from "next/server";

export async function GET(request: NextRequest) {
  try {
    await dbConnect();

    const question_list = await Question.find().select("question");

    if (!question_list?.length) {
      return Response.json(
        { status: false, message: "Quiz not found" },
        { status: 400 }
      );
    }

    const templist = await Promise.all(
      question_list?.map(async (question: any) => {
        const options = await Option.find(
          {
            question_id: question?._id,
          },
          {
            option: 1,
          }
        );

        return {
          ...question.toObject(),
          options,
        };
      })
    );

    const resData = {
      data: {
        question_list: templist,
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
