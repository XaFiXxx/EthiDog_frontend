
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Adoption responsable",
  description:
    "Préparez l'adoption d'un chien en comprenant ses besoins et les responsabilités qu'elle implique.",
};

const besoins = [
  {
    icon: "⏰",
    title: "Du temps au quotidien",
    description:
      "Promenades, interactions, apprentissages et présence : un chien a besoin de temps et d'attention chaque jour.",
  },
  {
    icon: "🧠",
    title: "Une stimulation adaptée",
    description:
      "Explorer, renifler, jouer et apprendre sont des activités essentielles à son équilibre.",
  },
  {
    icon: "🏡",
    title: "Un environnement sécurisant",
    description:
      "Maison ou appartement, l'essentiel est de répondre aux besoins du chien et de lui offrir un espace de repos.",
  },
  {
    icon: "💚",
    title: "Une relation de confiance",
    description:
      "Respecter ses émotions, ses limites et son rythme pour construire une relation sereine.",
  },
];

const questions = [
  "Combien de temps mon chien restera-t-il seul ?",
  "Puis-je assurer ses sorties et ses activités chaque jour ?",
  "Mon budget permet-il de couvrir les soins et les imprévus ?",
  "Que se passera-t-il pendant mes vacances ou mes absences ?",
  "Suis-je prêt à adapter mon quotidien pendant plusieurs années ?",
];

export default function AdoptionPage() {
  return (
    <>
      <section className="bg-[#f8f7f0] px-5 py-24 sm:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <div>
            <span className="rounded-full border border-[#dce7d8] bg-white px-5 py-2 text-sm font-bold text-[#37654c]">
              🐾 Adoption responsable
            </span>

            <h1 className="mt-9 text-5xl font-extrabold leading-tight text-[#234b3b] sm:text-6xl">
              Adopter un chien,
              <span className="block text-[#c28b53]">
                c'est changer deux vies.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-lg leading-8 text-[#65746a]">
              L'adoption est une aventure formidable, mais
              elle demande de la réflexion. Avant d'accueillir
              un compagnon, prenez le temps de comprendre
              ses besoins et les responsabilités qui vous attendent.
            </p>

            <Link
              href="/questionnaire"
              className="mt-9 inline-flex rounded-full bg-[#234b3b] px-8 py-4 font-bold text-white transition hover:bg-[#35644e]"
            >
              Préparer mon adoption →
            </Link>
          </div>

          <div className="flex min-h-[350px] items-center justify-center rounded-[40px] bg-gradient-to-br from-[#dce8d9] to-[#f3dfc7] p-10 sm:min-h-[440px]">
            <div className="text-center">
              <div className="text-[130px] sm:text-[170px]">
                🐕
              </div>
              <p className="mt-4 text-2xl font-extrabold text-[#234b3b]">
                Une décision pour la vie.
              </p>
              <p className="mt-3 text-[#65746a]">
                Pas simplement un coup de cœur.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 py-24 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <span className="text-sm font-bold tracking-widest text-[#b77d43] uppercase">
              Comprendre ses besoins
            </span>

            <h2 className="mt-5 text-4xl font-extrabold text-[#234b3b] sm:text-5xl">
              De quoi un chien a-t-il réellement besoin ?
            </h2>

            <p className="mt-6 text-lg leading-8 text-[#65746a]">
              Chaque chien est un individu. Son âge, sa santé,
              son tempérament et son histoire influencent ses besoins.
            </p>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2">
            {besoins.map((besoin) => (
              <article
                key={besoin.title}
                className="rounded-[28px] border border-[#e9eee6] bg-[#fffefa] p-9"
              >
                <span className="text-4xl">{besoin.icon}</span>
                <h3 className="mt-6 text-2xl font-extrabold text-[#234b3b]">
                  {besoin.title}
                </h3>
                <p className="mt-4 leading-8 text-[#65746a]">
                  {besoin.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#edf2ea] px-5 py-24 sm:px-8">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-2">
          <div>
            <span className="text-sm font-bold tracking-widest text-[#b77d43] uppercase">
              Avant de vous lancer
            </span>

            <h2 className="mt-5 text-4xl font-extrabold text-[#234b3b] sm:text-5xl">
              Les bonnes questions à se poser.
            </h2>

            <p className="mt-6 text-lg leading-8 text-[#65746a]">
              Il n'existe pas de profil parfait pour adopter.
              L'important est d'évaluer honnêtement votre
              situation et votre capacité à répondre aux
              besoins d'un chien.
            </p>
          </div>

          <div className="rounded-[30px] bg-white p-8 shadow-sm sm:p-10">
            <div className="space-y-6">
              {questions.map((question, index) => (
                <div
                  key={question}
                  className="flex gap-4 border-b border-[#edf0e9] pb-5 last:border-0"
                >
                  <span className="font-extrabold text-[#c28b53]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <p className="font-semibold text-[#234b3b]">
                    {question}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 py-24 sm:px-8">
        <div className="mx-auto max-w-7xl rounded-[36px] bg-[#234b3b] px-8 py-16 text-center text-white sm:px-16">
          <h2 className="text-4xl font-extrabold">
            Prêt à réfléchir à votre projet d'adoption ?
          </h2>

          <p className="mx-auto mt-6 max-w-2xl leading-8 text-[#d4e2d8]">
            Notre questionnaire pédagogique vous aidera
            à identifier vos points forts et les éléments
            à anticiper, sans jugement ni verdict automatique.
          </p>

          <Link
            href="/questionnaire"
            className="mt-9 inline-flex rounded-full bg-[#e8c298] px-9 py-4 font-extrabold text-[#234b3b] hover:bg-white"
          >
            Accéder au questionnaire →
          </Link>
        </div>
      </section>
    </>
  );
}
