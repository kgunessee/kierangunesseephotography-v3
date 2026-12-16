import DropdownItem from "@/app/components/DropdownItem";
import { useState, useEffect } from "react";

export default function GalleryDropdownButton() {
  const [dropdownOpen, setDropdownOpen] = useState(false);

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
        <DropdownItem src={"/locations"}>Locations</DropdownItem>
        <hr />
        <DropdownItem src={"/landscape"}>Landscape</DropdownItem>
        <DropdownItem src={"#"}>Water</DropdownItem>
        <DropdownItem src={"/astro"}>Astro</DropdownItem>
        <DropdownItem src={"#"}>Macro</DropdownItem>
        <DropdownItem src={"/iceland"}>Iceland</DropdownItem>
      </div>
    </div>
  );
}
