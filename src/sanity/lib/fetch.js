import { client } from "./client";

export async function sanityFetch(query, params = {}) {
  if (process.env.NODE_ENV === "development") {
    return client.fetch(query, params, {
      cache: "no-store",
    });
  }

  return client.fetch(query, params, {
    next: {
      revalidate: 300,
    },
  });
}
