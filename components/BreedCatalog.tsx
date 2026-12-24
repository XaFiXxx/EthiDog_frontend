
"use client";

import { useState } from "react";
import BreedCard from "@/components/BreedCard";
import type { RaceDemo } from "@/types/RaceDemo";

export default function BreedCatalog({ races }: { races: RaceDemo[] }) {
  const [recherche, setRecherche] = useState("");
  const [categorie, setCategorie] = useState("Toutes");

  const categories = [
    "Toutes",
    ...new Set(races.map((race) => race.categorie)),
  ];

  const racesFiltrees = races.filter((race) => {
    const correspondRecherche = race.nom
      .toLowerCase()
      .includes(recherche.trim().toLowerCase());

    const correspondCategorie =
      categorie === "Toutes" || race.categorie === categorie;

    return correspondRecherche && correspondCategorie;
  });

  return (
    <>
      <section className="bg-[#f8f7f0] px-5 py-20 sm:px-8 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <span className="inline-flex rounded-full border border-[#dce7d8] bg-white px-5 py-2 text-sm font-bold text-[#37654c]">
            🐾 Découvrir les races
          </span>

          <h1 className="mt-8 max-w-4xl text-5xl font-extrabold leading-tight text-[#234b3b] sm:text-6xl">
            Chaque chien est unique.
            <span className="block text-[#c28b53]">
              Apprenez à mieux le comprendre.
            </span>
          </h1>

          <p className="mt-7 max-w-3xl text-lg leading-8 text-[#65746a]">
            Découvrez les caractéristiques générales des races
            de chiens, leurs besoins et les points à connaître
            avant une adoption. Une race donne des indications,
            mais ne définit jamais entièrement un individu.
          </p>
        </div>
      </section>

      <section className="px-5 py-20 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="text-3xl font-extrabold text-[#234b3b]">
                Explorer les races
              </h2>
              <p className="mt-2 text-[#65746a]">
                {racesFiltrees.length} race(s) trouvée(s) — catalogue de démonstration
              </p>
            </div>

            <input
              type="search"
              value={recherche}
              onChange={(event) => setRecherche(event.target.value)}
              placeholder="Rechercher une race..."
              aria-label="Rechercher une race"
              className="w-full rounded-2xl border border-[#dce7d8] bg-white px-5 py-4 text-[#234b3b] outline-none focus:border-[#37654c] lg:max-w-sm"
            />
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            {categories.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setCategorie(item)}
                aria-pressed={categorie === item}
                className={`rounded-full px-5 py-3 text-sm font-bold transition ${
                  categorie === item
                    ? "bg-[#234b3b] text-white"
                    : "bg-[#edf2ea] text-[#37654c] hover:bg-[#dce8d9]"
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          {racesFiltrees.length > 0 ? (
            <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {racesFiltrees.map((race) => (
                <BreedCard key={race.slug} race={race} />
              ))}
            </div>
          ) : (
            <div className="mt-12 rounded-[28px] bg-[#f8f7f0] p-12 text-center">
              <p className="text-lg font-bold text-[#234b3b]">
                Aucune race trouvée.
              </p>
              <p className="mt-3 text-[#65746a]">
                Essayez une autre recherche ou une autre catégorie.
              </p>
            </div>
          )}
        </div>
      </section>

      <section className="px-5 pb-24 sm:px-8">
        <div className="mx-auto max-w-7xl rounded-[32px] bg-[#edf2ea] p-9 sm:p-12">
          <h2 className="text-3xl font-extrabold text-[#234b3b]">
            Une race ne définit pas un chien.
          </h2>

          <p className="mt-5 max-w-3xl leading-8 text-[#65746a]">
            Les caractéristiques présentées sont des tendances
            générales. Le comportement d'un chien dépend
            aussi de son histoire, de sa santé, de son
            environnement et de ses expériences.
            Prenez toujours le temps de connaître l'individu.
          </p>
        </div>
      </section>
    </>
  );
}
