
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Prévention de la maltraitance canine",
  description:
    "Reconnaître les signes de maltraitance et découvrir comment protéger les chiens.",
};

const situations = [
  {
    icon: "⚠️",
    title: "Violences physiques",
    description:
      "Coups, brutalités, manipulations douloureuses et autres violences infligées à un chien.",
  },
  {
    icon: "🏚️",
    title: "Négligence",
    description:
      "Privation de nourriture, d'eau, de soins vétérinaires ou conditions de vie inadaptées.",
  },
  {
    icon: "😟",
    title: "Souffrance psychologique",
    description:
      "Intimidations répétées, peur, stress chronique et absence de sécurité émotionnelle.",
  },
  {
    icon: "⛓️",
    title: "Pratiques coercitives",
    description:
      "Utilisation de la douleur, de la peur ou de la contrainte pour obtenir un comportement.",
  },
];

const etapes = [
  {
    number: "01",
    title: "Observer",
    description:
      "Identifier les faits préoccupants sans tirer de conclusions hâtives.",
  },
  {
    number: "02",
    title: "Documenter",
    description:
      "Noter les dates, les lieux et les faits observés, en respectant la loi et votre sécurité.",
  },
  {
    number: "03",
    title: "Signaler",
    description:
      "Contacter les autorités ou services compétents selon la situation et votre région.",
  },
];

export default function PreventionPage() {
  return (
    <>
      <section className="bg-[#f8f7f0] px-5 py-24 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <span className="inline-flex rounded-full border border-[#dce7d8] bg-white px-5 py-2 text-sm font-bold text-[#37654c]">
            🛡️ Prévention et protection animale
          </span>

          <h1 className="mt-9 max-w-5xl text-5xl font-extrabold leading-tight text-[#234b3b] sm:text-6xl">
            La maltraitance n'est
            <span className="block text-[#c28b53]">
              jamais une méthode d'éducation.
            </span>
          </h1>

          <p className="mt-8 max-w-3xl text-lg leading-8 text-[#65746a]">
            Protéger les chiens commence par comprendre
            ce qui peut leur faire du mal. Certaines formes
            de maltraitance sont visibles, d'autres sont
            plus difficiles à identifier.
          </p>

          <a
            href="#comprendre"
            className="mt-9 inline-flex rounded-full bg-[#234b3b] px-8 py-4 font-bold text-white transition hover:bg-[#35644e]"
          >
            Comprendre les situations →
          </a>
        </div>
      </section>

      <section
        id="comprendre"
        className="scroll-mt-24 px-5 py-24 sm:px-8"
      >
        <div className="mx-auto max-w-7xl">
          <span className="text-sm font-bold tracking-widest text-[#b77d43] uppercase">
            Reconnaître pour protéger
          </span>

          <h2 className="mt-5 max-w-3xl text-4xl font-extrabold text-[#234b3b] sm:text-5xl">
            Les différentes formes de maltraitance.
          </h2>

          <div className="mt-14 grid gap-6 sm:grid-cols-2">
            {situations.map((situation) => (
              <article
                key={situation.title}
                className="rounded-[28px] border border-[#e9eee6] bg-[#fffefa] p-9"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#eaf0e7] text-3xl">
                  {situation.icon}
                </div>

                <h3 className="mt-7 text-2xl font-extrabold text-[#234b3b]">
                  {situation.title}
                </h3>

                <p className="mt-4 leading-8 text-[#65746a]">
                  {situation.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#edf2ea] px-5 py-24 sm:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <div>
            <span className="text-sm font-bold tracking-widest text-[#b77d43] uppercase">
              Méthodes éducatives
            </span>

            <h2 className="mt-5 text-4xl font-extrabold text-[#234b3b] sm:text-5xl">
              La peur n'est pas du respect.
            </h2>

            <p className="mt-7 text-lg leading-8 text-[#65746a]">
              Un chien qui cesse de réagir sous la menace
              n'a pas nécessairement compris ce qu'on attend
              de lui. Il peut simplement chercher à éviter
              une expérience désagréable.
            </p>

            <p className="mt-5 text-lg leading-8 text-[#65746a]">
              Les méthodes fondées sur la douleur,
              l'intimidation ou la contrainte présentent
              des risques pour son bien-être et la relation
              avec son humain.
            </p>
          </div>

          <div className="rounded-[32px] bg-white p-9 shadow-sm">
            <h3 className="text-2xl font-extrabold text-[#234b3b]">
              Signaux d'alerte
            </h3>

            <div className="mt-7 space-y-5">
              {[
                "L'éducateur recommande de faire peur au chien.",
                "Il utilise la douleur comme moyen de correction.",
                "Il ignore les signes de stress ou de détresse.",
                "Il promet des résultats garantis en quelques séances.",
                "Il refuse d'expliquer ses méthodes.",
              ].map((signal) => (
                <div key={signal} className="flex items-start gap-4">
                  <span className="text-xl text-[#b77d43]">⚠</span>
                  <p className="leading-7 text-[#526157]">{signal}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 py-24 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-4xl font-extrabold text-[#234b3b] sm:text-5xl">
            Que faire face à une situation préoccupante ?
          </h2>

          <p className="mt-6 max-w-3xl leading-8 text-[#65746a]">
            Une intervention adaptée commence par des faits
            précis. Évitez de vous mettre en danger ou
            de confronter directement une personne violente.
          </p>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {etapes.map((etape) => (
              <article
                key={etape.number}
                className="rounded-[28px] bg-[#f8f7f0] p-9"
              >
                <span className="text-4xl font-extrabold text-[#c28b53]">
                  {etape.number}
                </span>

                <h3 className="mt-7 text-2xl font-extrabold text-[#234b3b]">
                  {etape.title}
                </h3>

                <p className="mt-4 leading-8 text-[#65746a]">
                  {etape.description}
                </p>
              </article>
            ))}
          </div>

          <p className="mt-10 rounded-2xl border border-[#dce7d8] bg-[#edf2ea] p-6 leading-7 text-[#234b3b]">
            <strong>Important :</strong> en cas de danger immédiat,
            contactez les services d'urgence compétents.
            Les procédures de signalement varient selon la région.
          </p>
        </div>
      </section>
    </>
  );
}
