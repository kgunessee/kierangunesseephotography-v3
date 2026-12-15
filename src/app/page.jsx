import Link from "next/link";
import Button from "@/app/components/Button";
import PhotoCard from "@/app/components/gallery/Photocard";

export default function Home() {
  const hello = "Hello World!";
  return (
    <main>
      <h1>Kieran Gunessee Photography {5 + 2}</h1>

      <p>Landscape, astrophotography and wildlife photography {hello}.</p>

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
