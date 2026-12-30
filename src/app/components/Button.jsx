"use client";
import Link from "next/link";

export default function Button({
  children,
  page,
  variant = "primary",
  uniqueStyle = "",
  onClick = null,
  replace = false,
}) {
  const styles = {
    primary: "py-2 px-3 hover:cursor-pointer duration-[50ms] hover:bg-white/10",
    secondary:
      "hover:cursor-pointer hover:bg-white/10 border-[1px] border-white/40",
    mobNav:
      "hover:cursor-pointer duration-75 hover:bg-white/10 text-2xl px-3 py-1.5",
  };

  return (
    <Link
      onClick={onClick}
      replace={replace}
      className={`${styles[variant]} ${uniqueStyle}`}
      href={page}
    >
      {children}
    </Link>
  );
}
