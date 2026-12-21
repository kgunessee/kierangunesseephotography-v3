"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

const homepageImages = [
  "/images/homepage/hp_Road_To_The_Mountain.webp",
  "/images/homepage/hp_Andromeda.webp",
  "/images/homepage/hp_Iceland_5.webp",
  "/images/homepage/hp_Iceland_12.webp",
];

export default function HomepageBackground() {
  const [bgImage, setBgImage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setBgImage((prevIndex) => (prevIndex + 1) % homepageImages.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="">
      {homepageImages.map((image, index) => (
        <Image
          key={image}
          src={image}
          alt=""
          fill
          sizes="100vw"
          loading="eager"
          className={`relative object-cover transition-opacity duration-1000 ${
            bgImage === index ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}
    </div>
  );
}
