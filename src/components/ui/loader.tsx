import Image from "next/image";
import React from "react";

const Loader = () => {
  return (
    <div className="text-center">
      <div>
        <Image
          src="/images/loader.svg"
          width={100}
          height={100}
          alt="Loader"
          className="mx-auto"
        />
      </div>
      <div>Loading...</div>
    </div>
  );
};

export default Loader;
