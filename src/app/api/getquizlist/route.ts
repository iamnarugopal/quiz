import db from "@/db/db";
export async function GET(request: Request) {
  console.log(request);
  const [rows, fields] = await db.promise().query("SELECT * FROM users");
  console.log(rows, fields);

  const resData = {
    status: 1,
    message: "Success",
    data: rows,
  };

  return Response.json(resData);
}
