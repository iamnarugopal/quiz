import dbConnect from "@/db/db";
import Question from "@/db/models/Question";
import Option from "@/db/models/Option";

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
    const { question, question_for_participant, options } = body;
    const newQuestion = new Question({
      question,
      question_for_participant,
    });
    await newQuestion.save();
    
    const savedOptions = await Promise.all(
      options.map(async (option: string) => {
        const newOption = new Option({
          question_id: newQuestion._id,
          option,
        });
        return await newOption.save();
      })
    );

    newQuestion.options = savedOptions;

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
