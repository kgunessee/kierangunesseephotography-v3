"use client";

import { useState, useEffect } from "react";
import Button from "@/app/components/Button";
import Link from "next/link";
import GalleryDropdownButton from "@/app/components/GalleryDropdownButton";
import Image from "next/image";
import { MainLogo } from "@/app/components/Icons";

export default function Navbar() {
  const [border, setBorder] = useState(false);

  useEffect(() => {
    document.body.classList.toggle("image-border-active", border);

    return () => {
      document.body.classList.remove("image-border-active");
    };
  }, [border]);

  return (
    <section>
      <nav className="lg:px-desktopXPadding px-mobileXPadding text-almost-white relative z-20 flex items-end justify-end p-6">
        <div className="flex w-fit items-center gap-6">
          <Button page={"/equipment"}>Equipment</Button>
          <GalleryDropdownButton />
        </div>
      </nav>
    </section>
  );
}
