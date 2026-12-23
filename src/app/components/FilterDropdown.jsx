"use client";

import { useEffect, useRef, useState } from "react";
import ChevronRight from "@/app/components/Icons";

export default function FilterDropdown({
  label,
  options,
  selected = [],
  onToggle,
}) {
  const [open, setOpen] = useState(false);
  const container = useRef(null);

  // Close when clicking outside or pressing Escape
  useEffect(() => {
    const handleClick = (event) => {
      if (!container.current?.contains(event.target)) setOpen(false);
    };
    const handleKey = (event) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("click", handleClick);
    document.addEventListener("keydown", handleKey);

    return () => {
      document.removeEventListener("click", handleClick);
      document.removeEventListener("keydown", handleKey);
    };
  }, []);

  return (
    <div ref={container} className={"relative"}>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="listbox"
        className={`flex items-center gap-1 border-[1px] py-1.5 pr-1 pl-3 text-sm duration-75 hover:cursor-pointer ${
          selected.length > 0
            ? "border-sky-700 bg-sky-700 hover:bg-sky-700/90"
            : "border-white/40 hover:bg-white/10"
        }`}
      >
        {label}
        {/*{selected.length > 0 && ` (${selected.length})`}*/}
        <ChevronRight
          className={`${open ? "rotate-90" : "rotate-0"} transform duration-200`}
        />
      </button>

      <div
        role="listbox"
        aria-multiselectable="true"
        aria-label={label}
        className={`bg-almost-black absolute top-full left-0 z-50 flex max-h-64 min-w-full flex-col gap-0.5 overflow-y-auto border-[1px] border-white/40 p-2 whitespace-nowrap transition-all duration-200 ease-in-out ${
          open
            ? "visible translate-y-1 opacity-100"
            : "invisible translate-y-0 opacity-0"
        }`}
      >
        {options.map((option) => {
          const isSelected = selected.includes(option);

          return (
            <label
              key={option}
              role="option"
              aria-selected={isSelected}
              className={
                "flex items-center gap-2 px-2 py-1 text-sm hover:cursor-pointer hover:bg-white/10"
              }
            >
              <input
                type="checkbox"
                checked={isSelected}
                onChange={() => onToggle(option)}
                className={"accent-sky-500"}
              />
              {option}
            </label>
          );
        })}
      </div>
    </div>
  );
}
