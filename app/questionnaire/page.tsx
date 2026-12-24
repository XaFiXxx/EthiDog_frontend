
"use client";

import { useState } from "react";
import Link from "next/link";

import { etapes } from "@/data/questionnaire";

const toutesLesQuestions = etapes.flatMap((etape) => etape.questions);

type Reponses = Record<string, string>;

type Conseil = {
  title: string;
  description: string;
};

function genererConseils(reponses: Reponses): Conseil[] {
  const conseils: Conseil[] = [];

  if (reponses.absence === "plus6") {
    conseils.push({
      title: "Anticiper les longues absences",
      description:
        "Votre organisation mérite une attention particulière. Certains chiens supportent difficilement les longues périodes de solitude. Une solution de garde, des passages réguliers et un apprentissage progressif de la solitude peuvent être nécessaires.",
    });
  } else if (reponses.absence === "4a6") {
    conseils.push({
      title: "Organiser les périodes de solitude",
      description:
        "Pensez à prévoir des activités adaptées et un apprentissage progressif de la solitude. Les besoins varient selon l'âge, la santé et l'histoire du chien.",
    });
  }

  if (reponses.sorties === "jardin") {
    conseils.push({
      title: "Le jardin ne remplace pas les promenades",
      description:
        "Même avec un grand jardin, un chien a besoin de découvrir de nouveaux environnements, de renifler et de vivre des expériences variées.",
    });
  } else if (reponses.sorties === "organiser") {
    conseils.push({
      title: "Prévoir une routine de sorties",
      description:
        "Avant l'adoption, réfléchissez aux moments disponibles pour les promenades, l'exploration et les activités adaptées au chien.",
    });
  }

  if (
    reponses.absences === "prevoir" ||
    reponses.absences === "non"
  ) {
    conseils.push({
      title: "Préparer une solution de garde",
      description:
        "Vacances, hospitalisation, déplacements ou imprévus : identifiez une personne ou un service fiable pouvant prendre soin du chien.",
    });
  }

  if (reponses.experience === "debutant") {
    conseils.push({
      title: "Se préparer à une première adoption",
      description:
        "Prendre le temps de découvrir le langage canin et les besoins fondamentaux est une excellente préparation. Un professionnel utilisant des méthodes respectueuses peut aussi vous accompagner.",
    });
  }

  if (
    reponses.education === "apprendre" ||
    reponses.education === "inconnu"
  ) {
    conseils.push({
      title: "Découvrir l'éducation respectueuse",
      description:
        "Renseignez-vous sur le renforcement positif, les besoins émotionnels et les méthodes non coercitives avant de choisir un éducateur.",
    });
  }

  if (reponses.difficultes === "incertain") {
    conseils.push({
      title: "Anticiper les difficultés possibles",
      description:
        "Un chien peut rencontrer des difficultés liées à la peur, à la santé ou à son environnement. Chercher à comprendre les causes est essentiel avant d'intervenir.",
    });
  }

  if (reponses.frais === "courantes" || reponses.frais === "renseigner") {
    conseils.push({
      title: "Prévoir les soins et les imprévus",
      description:
        "Au-delà des dépenses habituelles, des frais vétérinaires inattendus peuvent survenir. Renseignez-vous sur les solutions adaptées à votre situation.",
    });
  }

  if (
    reponses.engagement === "organiser" ||
    reponses.engagement === "decouvrir"
  ) {
    conseils.push({
      title: "Réfléchir à l'engagement sur plusieurs années",
      description:
        "Un déménagement, un changement d'emploi ou une évolution familiale peuvent modifier votre quotidien. Anticiper ces situations aide à préparer une adoption durable.",
    });
  }

  if (reponses.foyer === "enfants") {
    conseils.push({
      title: "Préparer la cohabitation avec les enfants",
      description:
        "Prévoyez des espaces de repos pour le chien, des interactions supervisées et des règles respectueuses pour tous les membres du foyer.",
    });
  }

  if (reponses.foyer === "animaux") {
    conseils.push({
      title: "Organiser la cohabitation entre animaux",
      description:
        "Les présentations doivent être progressives et adaptées aux individus. Prévoyez des espaces et des ressources séparés si nécessaire.",
    });
  }

  if (conseils.length === 0) {
    conseils.push({
      title: "Poursuivre votre préparation",
      description:
        "Vos réponses montrent plusieurs éléments déjà réfléchis. Continuez à vous informer sur les besoins du chien que vous envisagez d'accueillir, car chaque individu est différent.",
    });
  }

  return conseils;
}

export default function QuestionnairePage() {
  const [etapeActuelle, setEtapeActuelle] = useState(0);
  const [reponses, setReponses] = useState<Reponses>({});
  const [termine, setTermine] = useState(false);

  const etape = etapes[etapeActuelle];

  const questionsCompletes = etape.questions.every(
    (question) => reponses[question.id] !== undefined
  );

  const progression = Math.round(
    (toutesLesQuestions.filter(
      (question) => reponses[question.id] !== undefined
    ).length /
      toutesLesQuestions.length) *
      100
  );

  function choisirReponse(id: string, valeur: string) {
    setReponses((precedentes) => ({
      ...precedentes,
      [id]: valeur,
    }));
  }

  function continuer() {
    if (!questionsCompletes) return;

    if (etapeActuelle < etapes.length - 1) {
      setEtapeActuelle((actuelle) => actuelle + 1);
    } else {
      setTermine(true);
    }
  }

  function precedent() {
    if (termine) {
      setTermine(false);
      return;
    }

    setEtapeActuelle((actuelle) => Math.max(0, actuelle - 1));
  }

  function recommencer() {
    setEtapeActuelle(0);
    setReponses({});
    setTermine(false);
  }

  const conseils = termine ? genererConseils(reponses) : [];

  return (
    <>
      <section className="bg-[#f8f7f0] px-5 py-16 sm:px-8 lg:py-20">
        <div className="mx-auto max-w-4xl text-center">
          <span className="inline-flex rounded-full border border-[#dce7d8] bg-white px-5 py-2 text-sm font-bold text-[#37654c]">
            🐾 Questionnaire d'adoption
          </span>

          <h1 className="mt-8 text-4xl font-extrabold leading-tight text-[#234b3b] sm:text-5xl">
            Préparer mon adoption
            <span className="block text-[#c28b53]">
              en toute conscience.
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-[#65746a]">
            Quelques questions pour réfléchir à votre projet
            et mieux anticiper les besoins de votre futur compagnon.
            Il s'agit d'une version de démonstration : aucun classement de races n'est encore calculé.
          </p>
        </div>
      </section>

      <section className="bg-[#fffdf8] px-5 py-16 sm:px-8">
        <div className="mx-auto max-w-3xl">
          {!termine ? (
            <>
              <div className="mb-10">
                <div className="mb-4 flex items-center justify-between text-sm font-bold text-[#37654c]">
                  <span>
                    Étape {etapeActuelle + 1} sur {etapes.length}
                  </span>
                  <span>{progression} % complété</span>
                </div>

                <div className="h-3 overflow-hidden rounded-full bg-[#e3e9df]">
                  <div
                    className="h-full rounded-full bg-[#37654c] transition-all duration-300"
                    style={{ width: `${progression}%` }}
                  />
                </div>
              </div>

              <div className="rounded-[32px] border border-[#e8eee6] bg-white p-7 shadow-sm sm:p-12">
                <div className="text-center">
                  <span className="text-5xl">{etape.icon}</span>

                  <h2 className="mt-5 text-3xl font-extrabold text-[#234b3b]">
                    {etape.title}
                  </h2>

                  <p className="mt-3 text-[#65746a]">
                    {etape.subtitle}
                  </p>
                </div>

                <div className="mt-12 space-y-12">
                  {etape.questions.map((question, index) => (
                    <fieldset key={question.id}>
                      <legend className="text-xl font-extrabold text-[#234b3b]">
                        {index + 1}. {question.title}
                      </legend>

                      {question.description && (
                        <p className="mt-3 leading-7 text-[#65746a]">
                          {question.description}
                        </p>
                      )}

                      <div className="mt-6 grid gap-3">
                        {question.options.map((option) => {
                          const selectionnee =
                            reponses[question.id] === option.value;

                          return (
                            <label
                              key={option.value}
                              className={`flex cursor-pointer items-center gap-4 rounded-2xl border-2 p-5 transition ${
                                selectionnee
                                  ? "border-[#37654c] bg-[#edf2ea]"
                                  : "border-[#edf0e9] bg-white hover:border-[#b8cdbb]"
                              }`}
                            >
                              <input
                                type="radio"
                                name={question.id}
                                value={option.value}
                                checked={selectionnee}
                                onChange={() =>
                                  choisirReponse(
                                    question.id,
                                    option.value
                                  )
                                }
                                className="h-5 w-5 accent-[#37654c]"
                              />

                              <span className="font-semibold text-[#234b3b]">
                                {option.label}
                              </span>
                            </label>
                          );
                        })}
                      </div>
                    </fieldset>
                  ))}
                </div>

                <div className="mt-12 flex items-center justify-between gap-4 border-t border-[#edf0e9] pt-8">
                  <button
                    type="button"
                    onClick={precedent}
                    disabled={etapeActuelle === 0}
                    className="rounded-full border border-[#dce7d8] px-6 py-4 font-bold text-[#37654c] transition hover:bg-[#edf2ea] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    ← Précédent
                  </button>

                  <button
                    type="button"
                    onClick={continuer}
                    disabled={!questionsCompletes}
                    className="rounded-full bg-[#234b3b] px-7 py-4 font-bold text-white transition hover:bg-[#35644e] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    {etapeActuelle === etapes.length - 1
                      ? "Voir mon bilan →"
                      : "Continuer →"}
                  </button>
                </div>
              </div>
            </>
          ) : (
            <div className="rounded-[32px] border border-[#e8eee6] bg-white p-7 shadow-sm sm:p-12">
              <div className="text-center">
                <span className="text-6xl">💚</span>

                <h2 className="mt-6 text-4xl font-extrabold text-[#234b3b]">
                  Votre bilan de préparation
                </h2>

                <p className="mt-5 leading-8 text-[#65746a]">
                  Voici quelques pistes personnalisées à partir
                  de vos réponses. Ce bilan est informatif :
                  il ne détermine pas si vous êtes apte à adopter.
                </p>
              </div>

              <div className="mt-12 space-y-5">
                {conseils.map((conseil) => (
                  <article
                    key={conseil.title}
                    className="rounded-2xl border border-[#dce7d8] bg-[#f8faf6] p-7"
                  >
                    <h3 className="text-xl font-extrabold text-[#234b3b]">
                      {conseil.title}
                    </h3>

                    <p className="mt-4 leading-8 text-[#65746a]">
                      {conseil.description}
                    </p>
                  </article>
                ))}
              </div>

              <div className="mt-10 rounded-2xl bg-[#edf2ea] p-7">
                <h3 className="text-xl font-extrabold text-[#234b3b]">
                  🐾 Et maintenant ?
                </h3>

                <p className="mt-4 leading-8 text-[#65746a]">
                  Prenez le temps de rencontrer le chien,
                  de discuter avec le refuge ou l'éleveur
                  et de vous informer sur ses besoins individuels.
                  Une adoption responsable se prépare,
                  mais elle s'adapte aussi à chaque situation.
                </p>
              </div>

              <div className="mt-10 flex flex-wrap justify-center gap-4">
                <button
                  type="button"
                  onClick={precedent}
                  className="rounded-full border border-[#dce7d8] px-7 py-4 font-bold text-[#37654c] hover:bg-[#edf2ea]"
                >
                  ← Modifier mes réponses
                </button>

                <button
                  type="button"
                  onClick={recommencer}
                  className="rounded-full bg-[#234b3b] px-7 py-4 font-bold text-white hover:bg-[#35644e]"
                >
                  Recommencer
                </button>

                <Link
                  href="/races"
                  className="inline-flex items-center rounded-full bg-[#e8c298] px-7 py-4 font-bold text-[#234b3b] hover:bg-[#f0d4b5]"
                >
                  Découvrir les races →
                </Link>
              </div>
            </div>
          )}

          <p className="mt-8 text-center text-sm leading-7 text-[#8a978d]">
            Questionnaire pédagogique EthiDog — prototype local.
            Vos réponses restent dans cette page et ne sont
            pas envoyées à un serveur.
          </p>
        </div>
      </section>
    </>
  );
}
