"use client";

import { useState, useEffect } from "react";
import Button from "@/app/components/Button";
import Link from "next/link";
import GalleryDropdownButton from "@/app/components/GalleryDropdownButton";
import { MainLogo } from "@/app/components/Icons";
import { MobileNavbar } from "@/app/components/MobileNav";

export default function Navbar() {
  const [border, setBorder] = useState(false);

  const handleBorder = () => {
    setBorder((prev) => !prev);
  };

  useEffect(() => {
    document.body.classList.toggle("image-border-active", border);

    return () => {
      document.body.classList.remove("image-border-active");
    };
  }, [border]);

  return (
    <nav className="lg:px-desktopXPadding md:px-tabletXPadding px-mobileXPadding bg-blue-black text-almost-white relative z-10 flex items-center justify-between border-b-[1px] border-white/20 py-4">
      <Link href="/" className="text-xl font-semibold">
        <MainLogo mobileWidth={"w-[175px]"} desktopWidth={"md:w-[250px]"} />
      </Link>
      <div className="flex w-fit items-center gap-4">
        <div className="hidden w-fit items-center gap-4 md:flex">
          <button
            onClick={handleBorder}
            className={
              "px-3 py-2 duration-[50ms] hover:cursor-pointer hover:bg-white/10"
            }
          >
            {border ? "Border On" : "Border Off"}
          </button>
          <Button page={"/equipment"}>Equipment</Button>
          <GalleryDropdownButton />
        </div>
        <MobileNavbar />
      </div>
    </nav>
  );
}
