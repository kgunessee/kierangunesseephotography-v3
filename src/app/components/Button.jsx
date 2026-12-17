"use client";
import Link from "next/link";

export default function Button({
  children,
  page,
  variant = "primary",
  uniqueStyle = "",
}) {
  const styles = {
    primary: "py-2 px-3 hover:cursor-pointer duration-[50ms] hover:bg-white/10",
    secondary:
      "hover:cursor-pointer hover:bg-white/10 border-[1px] border-white/40",
  };

  return (
    <Link className={`${styles[variant]} ${uniqueStyle}`} href={page}>
      {children}
    </Link>
  );
}
