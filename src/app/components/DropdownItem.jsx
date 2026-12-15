import Link from "next/link";
import ChevronRight from "@/app/components/Icons";

export default function DropdownItem({ children, src }) {
  return (
    <div className={"group flex items-center hover:bg-white/10"}>
      <Link href={src}>{children}</Link>
      <ChevronRight className="transition-transform duration-300 group-hover:translate-x-1" />
    </div>
  );
}
