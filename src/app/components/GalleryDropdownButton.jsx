import DropdownItem from "@/app/components/DropdownItem";
import ChevronRight from "@/app/components/Icons";
import { useState, useEffect } from "react";
import { menuItems } from "@/app/components/MenuItems";
import Button from "@/app/components/Button";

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
          "flex items-center border-[1px] border-white/40 py-2 pr-1 pl-3 duration-[50ms] hover:cursor-pointer hover:bg-white/10"
        }
      >
        Gallery
        <ChevronRight
          className={`${dropdownOpen ? "rotate-90" : "rotate-0"} transform pt-0.5 duration-200`}
        />
      </button>

      <div
        className={`dropdown-menu bg-blue-black absolute top-full right-0 z-50 flex h-fit flex-col gap-1 border-[1px] border-white/40 p-4 transition-all duration-200 ease-in-out ${
          dropdownOpen
            ? "visible translate-y-2 opacity-100"
            : "invisible translate-y-0 opacity-0"
        } `}
      >
        {menuItems.slice(0, 2).map((item) => {
          return (
            <DropdownItem key={item} src={`/${item.toLowerCase()}`}>
              {item}
            </DropdownItem>
          );
        })}
        <hr className={"my-2 h-[1px] w-full border-none bg-white/40"} />

        {menuItems.slice(3).map((item) => {
          return (
            <DropdownItem key={item} src={`/${item.toLowerCase()}`}>
              {item}
            </DropdownItem>
          );
        })}
      </div>
    </div>
  );
}
