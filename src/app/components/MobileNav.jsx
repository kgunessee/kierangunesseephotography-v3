"use client";

import { useState, useEffect } from "react";
import Button from "@/app/components/Button";
import { BurgerMenuIcon } from "@/app/components/Icons";
import { useBackToClose } from "@/utils/useBackToClose";
import { menuItems } from "@/app/components/MenuItems";

export function MobileNavbar() {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const prepareForLink = useBackToClose(mobileNavOpen, () =>
    setMobileNavOpen(false),
  );

  useEffect(() => {
    if (!mobileNavOpen) return;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileNavOpen]);

  const handleMobileNavOpen = () => {
    setMobileNavOpen((prev) => !prev);
  };

  const closeMobileNav = () => {
    prepareForLink();
    setMobileNavOpen(false);
  };

  return (
    <section>
      <BurgerMenuIcon
        handleMobileNavOpen={handleMobileNavOpen}
        styleTop={
          mobileNavOpen
            ? "translate-y-1 rotate-45"
            : "-translate-y-0.5 rotate-0"
        }
        styleBottom={
          mobileNavOpen
            ? "-translate-y-[0.1rem] -rotate-45"
            : "translate-y-0.5 rotate-0"
        }
      />
      <nav
        className={`text-almost-white bg-blue-black ease-out ${mobileNavOpen ? "pointer-events-auto translate-0 opacity-100" : "pointer-events-none translate-x-full opacity-0"} fixed top-0 left-0 flex h-dvh w-full justify-end p-6 duration-300 md:hidden`}
      >
        <div
          className={`relative flex w-fit translate-y-[100px] flex-col items-end justify-start gap-4 duration-300 ease-out ${
            mobileNavOpen
              ? " opacity-100 delay-300"
              : "translate-x-[120px] opacity-0 delay-0"
          }`}
        >
          {menuItems.slice(0, 3).map((item) => {
            return (
              <Button
                key={item}
                onClick={closeMobileNav}
                replace
                variant={"mobNav"}
                page={`/${item.toLowerCase()}`}
              >
                {item}
              </Button>
            );
          })}
          <hr className={"my-2 h-[1px] w-full border-none bg-white/40"} />

          {menuItems.slice(3).map((item) => {
            return (
              <Button
                key={item}
                onClick={closeMobileNav}
                replace
                variant={"mobNav"}
                page={`/${item.toLowerCase()}`}
              >
                {item}
              </Button>
            );
          })}
        </div>
      </nav>
    </section>
  );
}
