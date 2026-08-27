"use client";

import { useState } from "react";
import Image from "next/image";
import { site } from "@/data/site";

/**
 * Profile photo with graceful fallback.
 * Drop a headshot at /public/profile.jpg and it appears automatically;
 * until then the monogram renders in its place.
 */
export function Avatar() {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <span className="grid size-16 place-items-center rounded-xl border border-accent/30 bg-accent/[0.06] font-mono text-lg font-semibold text-accent">
        {site.initials}
      </span>
    );
  }

  return (
    <Image
      src="/profile.jpg"
      alt={`Portrait of ${site.name}`}
      width={96}
      height={96}
      onError={() => setFailed(true)}
      className="size-16 rounded-xl object-cover object-center ring-1 ring-accent/25"
    />
  );
}
