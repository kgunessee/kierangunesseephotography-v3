"use client";

import { useState, useEffect } from "react";
import Button from "@/app/components/Button";
import Link from "next/link";
import GalleryDropdownButton from "@/app/components/GalleryDropdownButton";
import Image from "next/image";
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
    <section>
      <nav className="relative z-20 flex items-end justify-between p-6 px-40 text-white">
        <div className="flex w-fit items-center gap-6">
          <button onClick={handleBorder}>
            {border ? "Border On" : "Border Off"}
          </button>
          <Button page={"/equipment"}>Equipment</Button>
          <GalleryDropdownButton />
        </div>
      </nav>
    </section>
  );
}
