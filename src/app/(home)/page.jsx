import Button from "@/app/components/Button";
import HomepageBackground from "@/app/components/HomepageBackground";
import HomepageNavbar from "@/app/components/HomepageNavbar";
import { MainLogo } from "@/app/components/Icons";
import GalleryAllCategories from "@/app/components/GalleryAllCategories";

export const metadata = {
  title: "Photography",
  description:
    "Browse gallery collections by Kieran Gunessee, including landscapes, astrophotography, macro and more.",

  alternates: {
    canonical: "/gallery",
  },
};

export default function Home() {
  return (
    <section className={"bg-almost-black"}>
      <section className={"relative h-dvh"}>
        <HomepageBackground className={"absolute inset-0 overflow-hidden"} />
        <div
          className={
            "absolute top-0 left-0 h-full w-full overflow-hidden bg-black/60"
          }
        ></div>
        <HomepageNavbar />

        <div
          className={
            "absolute inset-0 z-10 flex flex-col items-center justify-center gap-8"
          }
        >
          <MainLogo
            mobileWidth={"w-3/4 md:w-[300px]"}
            desktopWidth={"md:w-[450px]"}
          />
          <h2 className={"px-6 text-center text-lg font-light md:text-xl"}>
            Astro, Landscape & Macro Photography based in the UK
          </h2>
          <Button
            page={"#gal"}
            variant={"secondary"}
            uniqueStyle={"font-light p-4 bg-white/10 text-xl"}
          >
            View my Gallery
          </Button>
        </div>
      </section>
      <div id="gal">
        <GalleryAllCategories />
      </div>
    </section>
  );
}
