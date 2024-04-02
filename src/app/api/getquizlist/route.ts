import dbConnect from "@/db/db";
import Option from "@/db/models/Option";

export async function GET(request: Request) {
  try {
    await dbConnect();
    const options = await Option.find().populate('question_id');
    const resData = {
      // data: options,
      status: 1,
      message: "success",
    };
    return Response.json(resData);
  } catch (err: any) {
    const resData = {
      status: 0,
      message: err,
    };
    console.log(err);
    return Response.json(resData, { status: 500 });
  }
}
