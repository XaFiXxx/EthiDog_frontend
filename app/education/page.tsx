
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Éducation canine respectueuse",
  description:
    "Comprendre l'éducation canine et apprendre à choisir un éducateur respectueux du bien-être animal.",
};

const principes = [
  {
    icon: "💚",
    title: "La confiance",
    description:
      "Créer un environnement sécurisant dans lequel le chien peut apprendre sans craindre la douleur ou l'intimidation.",
  },
  {
    icon: "🎯",
    title: "Le renforcement positif",
    description:
      "Encourager les comportements souhaités grâce à des récompenses adaptées aux motivations du chien.",
  },
  {
    icon: "🐕",
    title: "Le respect de l'individu",
    description:
      "Adapter les apprentissages à son âge, son état émotionnel, sa santé et son histoire.",
  },
];

const bonsSignaux = [
  "Explique clairement ses méthodes et ses objectifs.",
  "Prend en compte la santé et les émotions du chien.",
  "Privilégie les méthodes non coercitives.",
  "Respecte le rythme d'apprentissage de chaque individu.",
  "Accepte les questions et reconnaît les limites de ses compétences.",
];

const alertes = [
  "Utilise des corrections douloureuses ou intimidantes.",
  "Parle systématiquement de domination ou de soumission.",
  "Ignore les signes de peur ou de stress.",
  "Garantit des résultats immédiats.",
  "Refuse que vous assistiez aux séances sans justification claire.",
];

export default function EducationPage() {
  return (
    <>
      <section className="bg-[#f8f7f0] px-5 py-24 sm:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
          <div>
            <span className="inline-flex rounded-full border border-[#dce7d8] bg-white px-5 py-2 text-sm font-bold text-[#37654c]">
              🌿 Éducation canine respectueuse
            </span>

            <h1 className="mt-9 text-5xl font-extrabold leading-tight text-[#234b3b] sm:text-6xl">
              Éduquer,
              <span className="block text-[#c28b53]">
                ce n'est pas dominer.
              </span>
            </h1>

            <p className="mt-7 text-lg leading-8 text-[#65746a]">
              Une bonne éducation ne cherche pas à imposer
              l'obéissance par la peur. Elle aide le chien
              à comprendre son environnement et à développer
              des comportements adaptés, dans le respect
              de ses besoins.
            </p>

            <a
              href="#educateur"
              className="mt-9 inline-flex rounded-full bg-[#234b3b] px-8 py-4 font-bold text-white hover:bg-[#35644e]"
            >
              Bien choisir son éducateur →
            </a>
          </div>

          <div className="flex min-h-[400px] items-center justify-center rounded-[36px] bg-gradient-to-br from-[#dce8d9] to-[#f3dfc7] p-10">
            <div className="text-center">
              <span className="text-[130px]">🐕</span>
              <h2 className="mt-5 text-2xl font-extrabold text-[#234b3b]">
                Comprendre avant de corriger.
              </h2>
              <p className="mt-3 text-[#65746a]">
                Une relation basée sur la confiance.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 py-24 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <span className="text-sm font-bold tracking-widest text-[#b77d43] uppercase">
            Les fondamentaux
          </span>

          <h2 className="mt-5 text-4xl font-extrabold text-[#234b3b] sm:text-5xl">
            Les piliers d'une éducation respectueuse.
          </h2>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {principes.map((principe) => (
              <article
                key={principe.title}
                className="rounded-[28px] border border-[#e9eee6] bg-[#fffefa] p-9"
              >
                <span className="text-4xl">{principe.icon}</span>

                <h3 className="mt-7 text-2xl font-extrabold text-[#234b3b]">
                  {principe.title}
                </h3>

                <p className="mt-4 leading-8 text-[#65746a]">
                  {principe.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="educateur"
        className="scroll-mt-24 bg-[#edf2ea] px-5 py-24 sm:px-8"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <span className="text-sm font-bold tracking-widest text-[#b77d43] uppercase">
              Choisir un professionnel
            </span>

            <h2 className="mt-5 text-4xl font-extrabold text-[#234b3b] sm:text-5xl">
              Comment reconnaître un bon éducateur canin ?
            </h2>

            <p className="mt-6 text-lg leading-8 text-[#65746a]">
              Tous les professionnels n'utilisent pas les
              mêmes méthodes. Voici quelques critères
              pour vous aider à faire un choix éclairé.
            </p>
          </div>

          <div className="mt-14 grid gap-8 lg:grid-cols-2">
            <article className="rounded-[30px] bg-white p-9 shadow-sm">
              <h3 className="text-2xl font-extrabold text-[#234b3b]">
                ✓ Les signes encourageants
              </h3>

              <div className="mt-8 space-y-6">
                {bonsSignaux.map((signal) => (
                  <div key={signal} className="flex gap-4">
                    <span className="font-bold text-[#4d9067]">✓</span>
                    <p className="leading-7 text-[#526157]">{signal}</p>
                  </div>
                ))}
              </div>
            </article>

            <article className="rounded-[30px] bg-white p-9 shadow-sm">
              <h3 className="text-2xl font-extrabold text-[#a05b43]">
                ⚠ Les signaux d'alerte
              </h3>

              <div className="mt-8 space-y-6">
                {alertes.map((alerte) => (
                  <div key={alerte} className="flex gap-4">
                    <span className="font-bold text-[#b77d43]">⚠</span>
                    <p className="leading-7 text-[#526157]">{alerte}</p>
                  </div>
                ))}
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="px-5 py-24 sm:px-8">
        <div className="mx-auto max-w-7xl rounded-[36px] bg-[#234b3b] px-8 py-16 text-center text-white">
          <span className="text-5xl">💚</span>

          <h2 className="mt-6 text-4xl font-extrabold">
            Le respect n'empêche pas l'apprentissage.
          </h2>

          <p className="mx-auto mt-6 max-w-2xl leading-8 text-[#d4e2d8]">
            Un chien peut apprendre des règles et développer
            de nouvelles compétences sans subir de violence.
            La compréhension et la cohérence sont essentielles.
          </p>
        </div>
      </section>
    </>
  );
}
