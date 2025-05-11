"use client";
import React, { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useCopyToClipboard } from "@/hooks/useCopyToClipboard";
import { FaFacebookF, FaPlus, FaWhatsapp, FaXTwitter } from "react-icons/fa6";
import Loader from "@/components/ui/loader";
import { getScoreColor } from "@/utils/common";
import dayjs from "dayjs";
import Link from "next/link";

const QuizDetailPage = () => {
  const router = useRouter();
  const params = useParams();
  const [sharingUrl, setSharingUrl] = useState("");
  const [isLoaded, setIsLoaded] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [quizData, setQuizData] = useState(null);
  const domain = typeof window !== "undefined" ? window.location.origin : "";
  const { copy, isCopied } = useCopyToClipboard();
  const [socialURL, setSocialURL] = useState({
    facebook: "",
    twitter: "",
    whatsapp: "",
  });

  const fetchData = async () => {
    try {
      setIsLoaded(false);
      let res = await fetch(`/api/creator-quiz-detail?qid=${params?.qid}`);
      let data = await res.json();
      if (data?.status) {
        setQuizData(data?.data);
        const qurl = `${domain}/quiz?qid=${data?.data?.created_quiz_data?._id}`;
        setSharingUrl(qurl);
        setSocialURL({
          facebook: `https://www.facebook.com/sharer/sharer.php?u=${qurl}`,
          twitter: `https://twitter.com/intent/tweet?url=YOUR_URL&text=${qurl}`,
          whatsapp: `https://api.whatsapp.com/send?text=${qurl}`,
        });
      } else {
        toast.error("Quiz not found!");
        router.push("/quiz");
      }
      setIsLoaded(true);
    } catch (err) {
      console.log(err);
    }
  };

  const createNewQuiz = () => {
    try {
      localStorage.removeItem("QUIZ_ID");
      localStorage.removeItem("SUBMITTED_QUIZ_ID");
      router.push("/quiz");
    } catch (err) {
      console.log(err);
    }
  };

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
                  <Input type="text" readOnly defaultValue={sharingUrl} />
                </div>
                <div className="shrink-0">
                  <Button
                    variant={"destructive"}
                    onClick={() => copy(sharingUrl)}
                  >
                    {isCopied ? "Copied!" : "Copy"}
                  </Button>
                </div>
              </div>
              <div className="mt-3 grid grid-cols-3 gap-3">
                <div>
                  <Button className="w-full bg-[#1877F2]" asChild>
                    <a href={socialURL?.facebook} target="_blank">
                      <FaFacebookF /> Facebook
                    </a>
                  </Button>
                </div>
                <div>
                  <Button className="w-full bg-[#1DA1F2]" asChild>
                    <a href={socialURL?.twitter} target="_blank">
                      <FaXTwitter /> Twitter
                    </a>
                  </Button>
                </div>
                <div>
                  <Button className="w-full bg-[#25D366]" asChild>
                    <a href={socialURL?.whatsapp} target="_blank">
                      <FaWhatsapp /> WhatsApp
                    </a>
                  </Button>
                </div>
              </div>

              <div className={`relative flex items-center mt-5`}>
                <div className="flex-grow border-t border-gray-300"></div>
                <span className="flex-shrink mx-4 text-sm text-gray-500 uppercase">
                  OR
                </span>
                <div className="flex-grow border-t border-gray-300"></div>
              </div>

              <div className="mt-5 text-center">
                <Button
                  className="uppercase"
                  variant={"outline"}
                  type="button"
                  onClick={createNewQuiz}
                >
                  Create new Quiz
                </Button>
              </div>
            </div>

            <div className="bg-white p-3 lg:p-7 shadow rounded-lg mt-4">
              <h1 className="text-2xl font-semibold mb-3 text-center">
                Result
              </h1>
              <div>
                {isLoaded ? (
                  <>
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
                          {(quizData as any)?.submitted_quiz_data?.map(
                            (item: any, index: number) => (
                              <TableRow key={index}>
                                <TableCell className="font-medium hidden sm:table-cell">
                                  {index + 1}
                                </TableCell>
                                <TableCell>
                                  <div className="text-lg">
                                    {item?.participant_name}
                                  </div>
                                  <div className="text-xs text-gray-700 font-medium">
                                    {dayjs(item?.createdAt).format(
                                      "DD MMM YYYY, hh:mm A"
                                    )}
                                  </div>
                                </TableCell>
                                <TableCell
                                  className={`font-bold text-xl text-right ${getScoreColor(
                                    item?.obtained_score,
                                    item?.total_score
                                  )}`}
                                >
                                  {item?.obtained_score}/{item?.total_score}
                                </TableCell>
                                {/* <TableCell className="text-right font-bold text-xl">
                                <Button size={"icon"} variant={"secondary"}>
                                  <FaEye />
                                </Button>
                              </TableCell> */}
                              </TableRow>
                            )
                          )}
                        </TableBody>
                      </Table>
                    ) : (
                      <div className="border p-3 rounded-lg">No Data Found</div>
                    )}
                  </>
                ) : (
                  <Loader />
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default QuizDetailPage;
