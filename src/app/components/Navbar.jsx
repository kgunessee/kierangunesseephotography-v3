"use client";

import { useState, useEffect } from "react";
import Button from "@/app/components/Button";
import Link from "next/link";
import DropdownItem from "@/app/components/DropdownItem";

export default function Navbar() {
  const [border, setBorder] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const handleBorder = () => {
    setBorder((prev) => !prev);
  };

  useEffect(() => {
    document.body.classList.toggle("image-border-active", border);

    return () => {
      document.body.classList.remove("image-border-active");
    };
  }, [border]);

  const toggleDropdown = () => {
    setDropdownOpen((prev) => !prev);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!event.target.closest(".dropdown-container")) {
        setDropdownOpen(false);
      }
    };

    document.addEventListener("click", handleClickOutside);

    return () => {
      document.removeEventListener("click", handleClickOutside);
    };
  }, []);

  return (
    <nav className="flex items-center justify-between bg-black p-6 px-40 text-white">
      <Link href="/" className="text-xl font-semibold">
        Kieran Gunessee Photography
      </Link>
      <div className="flex w-fit items-center gap-6">
        <button onClick={handleBorder}>
          {border ? "Border On" : "Border Off"}
        </button>
        <Button page={"/equipment"}>Equipment</Button>
        <div className={"dropdown-container relative"}>
          <button
            onClick={toggleDropdown}
            className={
              "border-[1px] px-3 py-2 hover:cursor-pointer hover:bg-white/10"
            }
          >
            Gallery
          </button>

          <div
            className={`dropdown-menu absolute top-full right-0 z-50 h-fit border-[1px] bg-black p-4 transition-all duration-300 ease-in-out ${
              dropdownOpen
                ? "visible translate-y-0 opacity-100"
                : "invisible -translate-y-2 opacity-0"
            } `}
          >
            <DropdownItem src={"/photography"}>Gallery</DropdownItem>
            <DropdownItem src={"#"}>Locations</DropdownItem>
            <hr />
            <DropdownItem src={"/landscape"}>Landscape</DropdownItem>
            <DropdownItem src={"#"}>Water</DropdownItem>
            <DropdownItem src={"/astro"}>Astro</DropdownItem>
            <DropdownItem src={"#"}>Macro</DropdownItem>
            <DropdownItem src={"/iceland"}>Iceland</DropdownItem>
          </div>
        </div>
      </div>
    </nav>
  );
}
