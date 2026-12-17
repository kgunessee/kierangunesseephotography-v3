import Link from "next/link";
import ChevronRight from "@/app/components/Icons";

export default function DropdownItem({ children, src }) {
  return (
    <Link
      href={src}
      className={
        "group flex items-center px-2 py-1 duration-[50ms] hover:bg-white/10"
      }
    >
      {children}
      <ChevronRight className="pt-0.5 transition-transform duration-200 group-hover:translate-x-1" />
    </Link>
  );
}
