import dbConnect from "@/db/db";
import Option from "@/db/models/Option";

export async function GET() {
  try {
    await dbConnect();
    const dataList = await Option.find().populate('question_id');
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
