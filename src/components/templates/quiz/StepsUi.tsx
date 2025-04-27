import React from "react";

interface StepsUiProps {
  totalSteps: number;
  activeStep: number;
}

const StepsUi: React.FC<StepsUiProps> = ({ activeStep, totalSteps }) => {
  return (
    <div className="relative flex items-center justify-center w-full max-w-3xl mx-auto">
      {/* Background Line */}
      <div className="absolute top-1/2 left-3 md:left-5 right-3 md:right-5 h-1 bg-gray-300 transform -translate-y-1/2" />

      {/* Foreground Active Line */}
      <div
        className="absolute top-1/2 left-5 h-1 bg-destructive transform -translate-y-1/2 transition-all duration-300 ease-in-out"
        style={{
          width:
            activeStep === totalSteps
              ? `calc(100% - 40px)` // 20px left + 20px right = 40px
              : `calc((${
                  (activeStep - 1) / (totalSteps - 1)
                } * (100% - 40px)))`,
        }}
      />

      {/* Steps */}
      <div className="flex justify-between w-full relative z-10">
        {Array.from({ length: totalSteps }).map((_, index) => {
          const stepNumber = index + 1;
          const isCompleted = stepNumber < activeStep;
          const isActive = stepNumber === activeStep;

          return (
            <div key={index} className="flex flex-col items-center">
              <div
                className={`
                w-5 h-5 md:w-7 md:h-7 rounded-full flex items-center justify-center font-bold text-xs 
                ${
                  isCompleted
                    ? "bg-destructive text-white" // completed step
                    : isActive
                    ? "border-2 border-destructive text-destructive bg-white" // active step
                    : "bg-gray-300 text-gray-700" // upcoming step
                }
              `}
              >
                {stepNumber}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default StepsUi;
