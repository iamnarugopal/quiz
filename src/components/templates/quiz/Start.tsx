import { Button } from "@/components/ui/button";
import React from "react";
import { Input } from "@/components/ui/input";

const Start = () => {
  return (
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
  );
};

export default Start;
