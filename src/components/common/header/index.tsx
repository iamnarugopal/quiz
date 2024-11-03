import Image from "next/image";
import Link from "next/link";
import React from "react";

const Header = () => {
  return (
    <header className="shrink-0 bg-white py-3 shadow-sm">
      <div className="container">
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
        </div>
      </div>
    </header>
  );
};

export default Header;
