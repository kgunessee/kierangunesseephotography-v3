"use client";

import { useState } from "react";
import Button from "@/app/components/Button";
import Link from "next/link";
import DropdownItem from "@/app/components/DropdownItem";

export default function Navbar() {
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const toggleDropdown = () => {
    // setDropdownOpen((prev) => !prev);
    document.querySelector(".dropdown-menu").classList.toggle("hidden");
  };

  document.addEventListener("click", (event) => {
    if (!event.target.closest(".dropdown-container")) {
      document.querySelector(".dropdown-menu").classList.add("hidden");
    }
  });

  return (
    <nav className="flex items-center justify-between bg-black p-6 px-40 text-white">
      <Link href="/" className="text-xl font-semibold">
        Kieran Gunessee Photography
      </Link>
      <div className="flex w-fit items-center gap-6">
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
            className={
              "dropdown-menu absolute top-full right-0 z-50 h-fit border-[1px] p-4"
            }
          >
            <DropdownItem src={"/photography"}>Gallery</DropdownItem>
            <DropdownItem src={"#"}>Locations</DropdownItem>
            <hr />
            <DropdownItem src={"/landscape"}>Landscape</DropdownItem>
            <DropdownItem src={"#"}>Water</DropdownItem>
            <DropdownItem src={"astro"}>Astro</DropdownItem>
            <DropdownItem src={"#"}>Macro</DropdownItem>
          </div>
        </div>
      </div>
    </nav>
  );
}
