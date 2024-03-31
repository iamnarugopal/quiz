import connect from "@/db/db";
import Question from "@/db/models/Question";
import Option from "@/db/models/Option";

export async function GET(request: Request) {
  try {
    await connect();
    const options = await Option.find().populate();
    const resData = {
      data: options,
      status: 1,
      message: "success",
    };
    return Response.json(resData);
  } catch (err) {
    return Response.json("Error in fetching questions" + err, { status: 500 });
  }
}
