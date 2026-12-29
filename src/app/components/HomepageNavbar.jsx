"use client";
import { MobileNavbar } from "@/app/components/MobileNav";
import Button from "@/app/components/Button";
import GalleryDropdownButton from "@/app/components/GalleryDropdownButton";

export default function Navbar() {
  return (
    <section>
      <nav className="lg:px-desktopXPadding px-mobileXPadding text-almost-white relative z-20 flex items-end justify-end p-6">
        <div className="flex w-fit items-center gap-6">
          <div className="hidden w-fit items-center gap-6 md:flex">
            <Button page={"/equipment"}>Equipment</Button>
            <GalleryDropdownButton />
          </div>
          <MobileNavbar />
        </div>
      </nav>
    </section>
  );
}
