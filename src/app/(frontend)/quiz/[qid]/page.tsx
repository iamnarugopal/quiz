"use client";
import React, { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { FaExclamation, FaEye } from "react-icons/fa6";

const QuizScore: React.FC = () => {
  const router = useRouter();
  const params = useParams();
  const [quizData, setQuizData] = useState();

  const fetchData = async () => {
    try {
      let res = await fetch(`/api/creator-quiz-detail?qid=${params?.qid}`);
      let data = await res.json();
      if (data?.status) {
        setQuizData(data?.data);
      } else {
        toast.error("Quiz not found!");
        router.push("/quiz");
      }
    } catch (err) {
      console.log(err);
    }
  };
  console.log(quizData);

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <section className="py-4">
      <div className="container mx-auto px-3">
        <div className="">
          <div className="md:w-[550px] lg:w-[600px] mx-auto">
            <div className="bg-white p-3 lg:p-7 shadow rounded-lg">
              <h1 className="text-2xl font-semibold mb-3 text-center">
                Share quiz url to your friends
              </h1>

              <div className="flex gap-3">
                <div className="grow">
                  <Input type="text" readOnly />
                </div>
                <div className="shrink-0">
                  <Button>Copy</Button>
                </div>
              </div>
              <div className="mt-3 grid grid-cols-3 gap-3">
                <div>
                  <Button className="w-full">Facebook</Button>
                </div>
                <div>
                  <Button className="w-full">Facebook</Button>
                </div>
                <div>
                  <Button className="w-full">Facebook</Button>
                </div>
              </div>
            </div>

            <div className="bg-white p-3 lg:p-7 shadow rounded-lg mt-4">
              <h1 className="text-2xl font-semibold mb-3 text-center">
                Result
              </h1>
              <div>
                {(quizData as any)?.submitted_quiz_data?.length > 0 ? (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="hidden sm:table-cell sm:w-[100px] md:w-[150px]">
                          Sr. No.
                        </TableHead>
                        <TableHead>Name</TableHead>
                        <TableHead className="text-right">Score</TableHead>
                        {/* <TableHead className="text-right">Result</TableHead> */}
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      <TableRow>
                        <TableCell className="font-medium hidden sm:table-cell">
                          1
                        </TableCell>
                        <TableCell>
                          <div className="text-lg">Naru Gopal</div>
                          <div className="text-xs text-gray-700 font-medium">
                            20 Jan 2025, 10:20 pm
                          </div>
                        </TableCell>
                        <TableCell className="font-bold text-xl text-right">
                          4/20
                        </TableCell>
                        {/* <TableCell className="text-right font-bold text-xl">
                              <Button size={"icon"} variant={"secondary"}>
                                <FaEye />
                              </Button>
                            </TableCell> */}
                      </TableRow>
                    </TableBody>
                  </Table>
                ) : (
                  <div className="border p-3 rounded-lg">No Data Found</div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default QuizScore;
