"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { AstrobinLogo, InstagramLogo } from "@/app/components/Icons";

export function Footer() {
  const date = new Date();
  const year = date.getFullYear();

  return (
    <>
      <footer
        className={`bg-almost-black px-mobileXPadding text-almost-white lg:px-desktopXPadding flex h-auto flex-col-reverse items-end border-t-[1px] border-white/20 pt-1 sm:h-20 sm:flex-row sm:items-center sm:justify-between md:pt-0`}
      >
        <p
          className={`text-almostBlack/70 dark:text-almostWhite/70 mb-2 text-sm sm:mb-0 lg:text-base`}
        >
          © Kieran Gunessee {year}. Website designed and developed by me.
        </p>
        <div
          className={`relative flex items-center gap-4 rounded p-1 opacity-80`}
        >
          <Link
            href={"https://www.astrobin.com/users/Kieran_Gunessee/"}
            target="_blank"
            className="group relative"
          >
            <AstrobinLogo />
          </Link>
          <Link
            href={"https://www.instagram.com/kieran_gunessee_photography/"}
            target="_blank"
            className="group relative"
          >
            <InstagramLogo />
          </Link>
        </div>
      </footer>
    </>
  );
}
