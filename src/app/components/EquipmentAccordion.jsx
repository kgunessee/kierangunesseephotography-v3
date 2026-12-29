"use client";

import { useState } from "react";
import ChevronRight from "@/app/components/Icons";

export default function EquipmentAccordion({ children, equipment }) {
  const [accordionOpen, setAccordionOpen] = useState(true);

  const handleAccordionOpen = () => {
    setAccordionOpen((prev) => !prev);
  };
  return (
    <section className={"w-full md:w-1/3"}>
      <div
        onClick={handleAccordionOpen}
        className={`bg-blue-black hover:bg-blue-black-lighter mb-2 flex items-center justify-between p-2 text-lg duration-75 hover:cursor-pointer`}
      >
        {children}
        <ChevronRight
          className={`pt-0.5 transition-transform duration-200 group-hover:translate-x-1 ${accordionOpen ? "rotate-90" : ""}`}
        />
      </div>
      <div
        className={`${accordionOpen ? "-mt-2 mb-4 max-h-[999px] overflow-auto border-t-[1px] py-2" : "mb-0 max-h-0 overflow-hidden"} border-white/20 bg-white/5 px-2 duration-200 ease-out`}
      >
        {Object.entries(equipment).map(([category, items]) => (
          <div key={category}>
            <h3 className={"font-semibold"}>{category}</h3>

            <ul>
              {Object.entries(items).map(([id, item]) => (
                <li className={"mb-1 ml-6 list-disc"} key={id}>
                  {item.name}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
