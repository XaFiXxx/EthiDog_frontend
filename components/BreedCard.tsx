import Link from "next/link";
import type { RaceDemo } from "@/types/RaceDemo";
import BreedPhoto from "./BreedPhoto";

export default function BreedCard({ race }: { race: RaceDemo }) {
  return (
    <article
      className="overflow-hidden rounded-[28px] border border-[#e9eee6] bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
    >
      <div className="relative h-64 overflow-hidden bg-[#edf2ea]">
        <BreedPhoto race={race} />
      </div>

      <div className="p-7">
        <span className="inline-flex rounded-full bg-[#edf2ea] px-4 py-2 text-xs font-bold text-[#37654c]">
          {race.categorie}
        </span>

        <h3 className="mt-5 text-2xl font-extrabold text-[#234b3b]">
          {race.nom}
        </h3>

        <p className="mt-2 text-sm text-[#9a8065]">
          Origine : {race.origine}
        </p>

        <p className="mt-5 min-h-20 leading-7 text-[#65746a]">
          {race.description}
        </p>

        <div className="mt-6 flex justify-between border-t border-[#edf0e9] pt-5 text-sm">
          <span className="text-[#65746a]">
            Taille
          </span>
          <span className="font-bold text-[#234b3b]">
            {race.taille}
          </span>
        </div>

        <div className="mt-3 flex justify-between text-sm">
          <span className="text-[#65746a]">
            Activité
          </span>
          <span className="font-bold text-[#234b3b]">
            {race.activite}
          </span>
        </div>

        <Link
          href={`/races/${race.slug}`}
          className="mt-7 inline-flex w-full items-center justify-center rounded-full bg-[#234b3b] px-6 py-4 font-bold text-white transition hover:bg-[#35644e]"
        >
          Découvrir la race →
        </Link>
      </div>
    </article>
  );
}
