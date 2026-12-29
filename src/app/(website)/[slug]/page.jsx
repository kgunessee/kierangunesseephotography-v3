import { sanityFetch } from "@/sanity/lib/fetch";

import {
  collectionBySlugQuery,
  photographsByCollectionQuery,
} from "@/sanity/lib/queries";

import { notFound } from "next/navigation";
import { generateFilterOptions } from "@/utils/filtering";
import Gallery from "@/app/components/Gallery";
import { cache } from "react";
import { siteConfig } from "@/utils/site";
import { urlFor } from "@/sanity/lib/image";

export const revalidate = 300;

export async function generateStaticParams() {
  return [];
}

const getCollection = cache(async (slug) => {
  return sanityFetch(collectionBySlugQuery, { slug });
});

export async function generateMetadata({ params }) {
  const { slug } = await params;

  const collection = await getCollection(slug);

  if (!collection) {
    return {
      title: "Collection Not Found",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const title = collection.title;

  const description =
    collection.description ||
    `Explore the ${collection.title} photography collection by Kieran Gunessee.`;

  const pageUrl = `${siteConfig.url}/${slug}`;

  const coverImage = collection.coverImage?.image;

  const imageUrl = coverImage?.asset
    ? urlFor(coverImage.asset).width(1200).height(630).fit("crop").url()
    : null;

  const socialTitle = `${title} | ${siteConfig.name}`;

  return {
    title,
    description,

    alternates: {
      canonical: pageUrl,
    },

    openGraph: {
      title: socialTitle,
      description,
      url: pageUrl,
      siteName: siteConfig.name,
      type: "website",
      locale: "en_GB",

      ...(imageUrl && {
        images: [
          {
            url: imageUrl,
            width: 1200,
            height: 630,
            alt: collection.coverImage?.alt || title,
          },
        ],
      }),
    },

    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,

      ...(imageUrl && {
        images: [imageUrl],
      }),
    },
  };
}

export default async function CollectionPage({ params }) {
  const { slug } = await params;

  const collection = await getCollection(slug);

  if (!collection) {
    notFound();
  }

  const gradients = {
    landscape: "to-emerald-600/10",
    astro: "to-indigo-700/[7%]",
    water: "to-sky-500/10",
    macro: "to-amber-600/[7%]",
    woodland: "to-green-700/[10%]",
  };

  const gradient = Object.entries(gradients).find(([key]) =>
    collection.title.toLowerCase().includes(key),
  )?.[1];

  const photos = await sanityFetch(photographsByCollectionQuery, {
    collectionId: collection._id,
  });

  const filters = generateFilterOptions(photos, collection.filters ?? []);

  return (
    <section
      className={`px-mobileXPadding md:px-tabletXPadding lg:px-desktopXPadding bg-gradient-fromto-tr from-50% ${gradient} pb-4`}
    >
      <h1 className={"text-almost-white mt-4 mb-2 text-3xl"}>
        {collection.title}
      </h1>
      <p className={"text-almost-white mb-4 text-xl font-light"}>
        {collection.description}
      </p>
      <hr className={"mb-4 h-[1px] border-none bg-white/40"} />

      <Gallery
        key={collection._id}
        photos={photos}
        filters={filters}
        collection={collection}
      />
    </section>
  );
}
