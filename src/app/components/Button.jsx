"use client";
import Link from "next/link";

export default function Button({
  children,
  page,
  variant = "primary",
  onClick,
}) {
  const styles = {
    primary: "py-2 px-3 hover:cursor-pointer hover:bg-white/10",
    secondary: "border border-black text-black bg-white",
  };

  const handleClick = () => {
    alert("button clicked");
  };

  return (
    <Link className={`${styles[variant]}`} href={page}>
      {children}
    </Link>
  );
}
