"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function Error({ error, reset }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="space-y-4 py-20 text-center">
      <h1>Something went wrong</h1>

      <p>We were unable to load this photography collection.</p>

      <button
        type="button"
        onClick={() => reset()}
        className="border px-4 py-2"
      >
        Try Again
      </button>

      <div>
        <Link href="/photography">Return to Photography</Link>
      </div>
    </main>
  );
}
