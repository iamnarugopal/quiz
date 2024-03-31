import { Button } from "@/components/ui/button";
import Link from "next/link";
import React from "react";
import styles from "./quiz.module.scss";
import { Input } from "@/components/ui/input";
const Start = () => {
  return (
    <section className="py-4">
      <div className="container mx-auto px-3">
        <div className="flex justify-center">
          <div className="md:w-2/3 lg:w-1/2">
            <div className="bg-white p-3 lg:p-7 shadow rounded-lg">
              <div>
                <h1 className="text-xl sm:text-3xl mb-5 text-center">
                  🏆Test Your Bond Challenge🏆
                </h1>
                <div className={`${styles.ul_div} mb-3`}>
                  <h5 className="text-xl font-bold mb-3">Instructions:</h5>
                  <ul>
                    <li>
                      <span></span>
                      <p>Enter your name</p>
                    </li>
                    <li>
                      <span></span>
                      <p>Answer 5 Questions about yourself.</p>
                    </li>
                    <li>
                      <span></span>
                      <p>Your quiz link will be ready.</p>
                    </li>
                    <li>
                      <span></span>
                      <p>Share your quiz link with your friends.</p>
                    </li>
                    <li>
                      <span></span>
                      <p>Your friends will try to guess the right answers.</p>
                    </li>
                    <li>
                      <span></span>
                      <p>
                        Check the score of your friends at your score board.
                      </p>
                    </li>
                  </ul>
                </div>
                <div className="text-center">
                  <Input className="mb-3" placeholder="Enter your name" />
                  <Button
                    className="uppercase text-md px-10"
                    variant={"destructive"}
                    size={"lg"}
                  >
                    Start !
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Start;
