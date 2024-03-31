import Image from "next/image";
import Link from "next/link";
import React from "react";
// import ModeToggle from "./ThemeToggle";

const Header = () => {
  return (
    <header className="shrink-0 bg-primary py-3">
      <div className="container mx-auto">
        <div className="flex justify-center items-center">
          <div className="flex grow justify-center">
            <Link href="/" className="">
              <Image
                src="/images/logo.png"
                width={173}
                height={40}
                alt="Logo"
                className="object-contain"
              />
            </Link>
          </div>

          {/* <div className="ms-auto">
            <ModeToggle />
          </div> */}
        </div>
      </div>
    </header>
  );
};

export default Header;
