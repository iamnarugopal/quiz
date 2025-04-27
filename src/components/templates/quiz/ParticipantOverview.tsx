import React from "react";

interface ParticipantOverviewProps {
  creatorName: string;
  totalQuestion: number;
}

const ParticipantOverview: React.FC<ParticipantOverviewProps> = ({
  creatorName,
  totalQuestion,
}) => {
  return (
    <div>
      <h1 className="text-xl sm:text-3xl mb-5 text-center">
        🏆 Prove How Well You Know {creatorName}!🏆
      </h1>
      <div className={`mb-3`}>
        <h5 className="text-xl font-bold mb-2">Instructions:</h5>
        <ul>
          <li className="flex gap-5 ">
            <span className="w-3 h-3 bg-blue-600 inline-block rounded-full mt-[6px]"></span>
            <p>Enter your name.</p>
          </li>
          <li className="flex gap-5 ">
            <span className="w-3 h-3 bg-violet-600 inline-block rounded-full mt-[6px]"></span>
            <p>
              Answer {totalQuestion} questions about {creatorName}.
            </p>
          </li>
          <li className="flex gap-5 ">
            <span className="w-3 h-3 bg-green-600 inline-block rounded-full mt-[6px]"></span>
            <p>See how many you can guess right.</p>
          </li>
          <li className="flex gap-5 ">
            <span className="w-3 h-3 bg-red-600 inline-block rounded-full mt-[6px]"></span>
            <p>Get your score at the end.</p>
          </li>
          <li className="flex gap-5 ">
            <span className="w-3 h-3 bg-yellow-400 inline-block rounded-full mt-[6px]"></span>
            <p>Share your results and challenge others!</p>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default ParticipantOverview;
