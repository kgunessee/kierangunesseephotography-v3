import Image from "next/image";

export default function PhotoCard({ src, title, location }) {
  return (
    <article>
      <div className="relative aspect-[3/2] overflow-hidden">
        <Image
          src={src}
          alt={title}
          fill
          sizes="(max-width: 40px) 100vw, (max-width: 24px) 1vw, 1vw"
          className="object-cover"
        />
      </div>

      <h2 className="mt-3 text-xl">{title}</h2>

      <p className="text-gray-500">{location}</p>
    </article>
  );
}
