import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { races } from "@/data/races";
import BreedPhoto from "@/components/BreedPhoto";

interface RacePageProps {
  params: Promise<{ slug: string }>;
}

// Next.js génère une page pour chacune des races de démonstration.
export function generateStaticParams() {
  return races.map(race => ({ slug: race.slug }));
}

export async function generateMetadata({ params }: RacePageProps): Promise<Metadata> {
  const { slug } = await params;
  const race = races.find(item => item.slug === slug);

  if (!race) return { title: "Race introuvable" };

  return {
    title: race.nom,
    description: race.description,
  };
}

export default async function RacePage({ params }: RacePageProps) {
  const { slug } = await params;
  const race = races.find(item => item.slug === slug);

  if (!race) notFound();

  return (
    <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:py-16">
      <Link href="/races" className="mb-8 inline-flex font-semibold text-[#37654c] hover:underline">
        ← Toutes les races
      </Link>

      <section className="grid items-start gap-8 lg:grid-cols-[1fr_1fr] lg:gap-14">
        <div className="aspect-[4/3] overflow-hidden rounded-[28px] bg-[#edf2ea]">
          <BreedPhoto race={race} />
        </div>

        <div className="lg:py-4">
          <p className="text-sm font-bold text-[#9a6b3b]">{race.categorie}</p>
          <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-[#234b3b] sm:text-5xl">
            {race.nom}
          </h1>
          <p className="mt-4 text-lg leading-8 text-[#65746a]">{race.description}</p>

          <dl className="mt-8 divide-y divide-[#e2e7df] rounded-2xl border border-[#e2e7df] bg-white px-6">
            <div className="flex justify-between gap-5 py-4">
              <dt className="text-[#65746a]">Origine</dt>
              <dd className="text-right font-semibold">{race.origine}</dd>
            </div>
            <div className="flex justify-between gap-5 py-4">
              <dt className="text-[#65746a]">Taille</dt>
              <dd className="text-right font-semibold">{race.taille}</dd>
            </div>
            <div className="flex justify-between gap-5 py-4">
              <dt className="text-[#65746a]">Activité</dt>
              <dd className="text-right font-semibold">{race.activite}</dd>
            </div>
          </dl>

          <p className="mt-5 text-sm leading-6 text-[#65746a]">
            Fiche de démonstration. Les informations complètes seront disponibles
            lorsque le catalogue sera connecté à EthiDog.
          </p>
        </div>
      </section>

      <section className="mt-12 rounded-[28px] bg-[#edf2ea] p-8 sm:p-10">
        <h2 className="text-2xl font-extrabold text-[#234b3b]">Préparer une adoption</h2>
        <p className="mt-4 max-w-3xl leading-7 text-[#65746a]">
          Ces caractéristiques sont des tendances générales. Le comportement, les besoins
          et le vécu varient entre les chiens. Prenez le temps de rencontrer l&apos;individu
          et de réfléchir à votre disponibilité avant une adoption.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/questionnaire" className="rounded-full bg-[#234b3b] px-6 py-3 font-semibold text-white hover:bg-[#35644e]">
            Préparer mon adoption
          </Link>
          <Link href="/adoption" className="rounded-full border border-[#b9cec0] px-6 py-3 font-semibold text-[#234b3b] hover:bg-white">
            En savoir plus
          </Link>
        </div>
      </section>
    </div>
  );
}
