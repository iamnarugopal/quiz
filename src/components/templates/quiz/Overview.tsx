import React from "react";

interface OverviewProps {
  totalQuestion: number;
}

const Overview: React.FC<OverviewProps> = ({ totalQuestion }) => {
  return (
    <div>
      <h1 className="text-xl sm:text-3xl mb-5 text-center">
        🏆Test Your Bond Challenge🏆
      </h1>
      <div className={`mb-3`}>
        <h5 className="text-xl font-bold mb-2">Instructions:</h5>
        <ul>
          <li className="flex gap-5 ">
            <span className="w-3 h-3 bg-blue-600 inline-block rounded-full mt-[6px]"></span>
            <p>Enter your name</p>
          </li>
          <li className="flex gap-5 ">
            <span className="w-3 h-3 bg-violet-600 inline-block rounded-full mt-[6px]"></span>
            <p>Answer {totalQuestion || 0} Questions about yourself.</p>
          </li>
          <li className="flex gap-5 ">
            <span className="w-3 h-3 bg-green-600 inline-block rounded-full mt-[6px]"></span>
            <p>Your quiz link will be ready.</p>
          </li>
          <li className="flex gap-5 ">
            <span className="w-3 h-3 bg-red-600 inline-block rounded-full mt-[6px]"></span>
            <p>Share your quiz link with your friends.</p>
          </li>
          <li className="flex gap-5 ">
            <span className="w-3 h-3 bg-yellow-400 inline-block rounded-full mt-[6px]"></span>
            <p>Your friends will try to guess the right answers.</p>
          </li>
          <li className="flex gap-5 ">
            <span className="w-3 h-3 bg-sky-600 inline-block rounded-full mt-[6px]"></span>
            <p>Check the score of your friends at your score board.</p>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Overview;
