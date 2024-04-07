import dbConnect from "@/db/db";
import Option from "@/db/models/Option";

export async function GET() {
  try {
    await dbConnect();
    const options = await Option.find();
    const resData = {
      data: options,
      status: 1,
      message: "success",
    };
    return Response.json(resData, { status: 200 });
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
    const { question_id, option_values } = body;
    const newOption = new Option({
      question_id,
      option_values: option_values.map((option_value: string) => ({
        option_value,
      })),
    });

    await newOption.save();
    const resData = {
      data: newOption,
      status: 1,
      message: "Option is created",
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
