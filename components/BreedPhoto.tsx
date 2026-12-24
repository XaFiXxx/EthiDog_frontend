"use client";

import { useState } from "react";
import type { RaceDemo } from "@/types/RaceDemo";

export default function BreedPhoto({ race }: { race: RaceDemo }) {
  const [unavailable, setUnavailable] = useState(false);

  if (unavailable) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-[#edf2ea] px-4 text-center text-sm text-[#65746a]">
        Photo indisponible
      </div>
    );
  }

  return (
    // Les photos proviennent des URL déjà présentes dans le prototype.
    // Les images seront gérées par le backend par la suite.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={race.image}
      alt={"Photo d'un " + race.nom}
      className="h-full w-full object-cover"
      loading="lazy"
      onError={() => setUnavailable(true)}
    />
  );
}
