"use client";

import { useState, useEffect } from "react";
import Button from "@/app/components/Button";
import Link from "next/link";
import GalleryDropdownButton from "@/app/components/GalleryDropdownButton";
import { MainLogo } from "@/app/components/Icons";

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
    <nav className="flex items-center justify-between bg-black p-6 px-40 text-white">
      <Link href="/" className="text-xl font-semibold">
        <MainLogo mobileWidth={"w-[175px]"} desktopWidth={"md:w-[250px]"} />
      </Link>
      <div className="flex w-fit items-center gap-6">
        <button onClick={handleBorder}>
          {border ? "Border On" : "Border Off"}
        </button>
        <Button page={"/equipment"}>Equipment</Button>
        <GalleryDropdownButton />
      </div>
    </nav>
  );
}
