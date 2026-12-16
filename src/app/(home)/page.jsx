import Link from "next/link";
import Button from "@/app/components/Button";
import PhotoCard from "@/app/components/gallery/Photocard";
import HomepageBackground from "@/app/components/HomepageBackground";
import HomepageNavbar from "@/app/components/HomepageNavbar";

export const metadata = {
  title: "Photography",
  description:
    "Browse photography collections by Kieran Gunessee, including landscapes, astrophotography, macro and more.",

  alternates: {
    canonical: "/photography",
  },
};

export default function Home() {
  return (
    <main>
      <section className={"relative h-dvh"}>
        <HomepageBackground className={"absolute inset-0 overflow-hidden"} />
        <HomepageNavbar />
      </section>

      <p>Landscape, astrophotography and wildlife photography.</p>

      <Button variant={"primary"} page={"/landscape"}>
        Landscape
      </Button>
      <Button variant={"secondary"} page={"/landscape"}>
        Astro
      </Button>
      <PhotoCard title={"Photo title"} src={"/globe.svg"} />
    </main>
  );
}
