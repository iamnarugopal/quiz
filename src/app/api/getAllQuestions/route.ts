import dbConnect from "@/db/db";
// import Question from "@/db/models/Question";
import Option from "@/db/models/Option";

export async function GET(request: Request) {
  try {
    await dbConnect();
    // const dataList = await Question.find().populate("options");

    // const dataList = await Question.aggregate([
    //   {
    //     $lookup: {
    //       from: 'options',
    //       localField: '_id',
    //       foreignField: 'question_id',
    //       as: 'options',
    //     },
    //   },
    // ]);

    const dataList = await Option.find().populate("question_id");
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
