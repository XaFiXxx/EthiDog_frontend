
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "EthiDog — Comprendre, respecter et protéger les chiens" },
  description:
    "EthiDog sensibilise au bien-être canin, à la prévention de la maltraitance, à l'éducation respectueuse et à l'adoption responsable.",
};

const rubriques = [
  {
    icon: "🛡️",
    title: "Prévenir la maltraitance",
    description:
      "Reconnaître les violences, comprendre les pratiques coercitives et s'informer sur la protection des chiens.",
    href: "/prevention",
    color: "bg-[#e5efe5]",
  },
  {
    icon: "🌿",
    title: "Éduquer avec respect",
    description:
      "Découvrir les méthodes éducatives respectueuses et apprendre à identifier les signaux d'alerte.",
    href: "/education",
    color: "bg-[#e8efed]",
  },
  {
    icon: "🐕",
    title: "Adopter en conscience",
    description:
      "Comprendre les besoins d'un chien et les responsabilités d'une adoption réfléchie.",
    href: "/adoption",
    color: "bg-[#f7ebdc]",
  },
  {
    icon: "🐾",
    title: "Découvrir les races",
    description:
      "Explorer les caractéristiques des races, leurs besoins et les points à anticiper avant une adoption.",
    href: "/races",
    color: "bg-[#f0ede4]",
  },
];

const engagements = [
  {
    icon: "💚",
    title: "Respecter",
    description:
      "Considérer le chien comme un être sensible, avec ses émotions et ses besoins.",
  },
  {
    icon: "📖",
    title: "Informer",
    description:
      "Rendre les connaissances sur le bien-être canin accessibles au plus grand nombre.",
  },
  {
    icon: "🛡️",
    title: "Protéger",
    description:
      "Sensibiliser aux pratiques dangereuses et encourager des comportements responsables.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-[#f8f7f0]">
        <div className="pointer-events-none absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-[#e5eee1] blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:py-28">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#dce7d8] bg-white px-5 py-2 text-sm font-semibold text-[#37654c]">
              <span className="h-2 w-2 rounded-full bg-[#78a581]" />
              Bienvenue sur EthiDog
            </span>

            <h1 className="mt-9 max-w-2xl text-5xl font-extrabold leading-[1.12] tracking-tight text-[#234b3b] sm:text-6xl lg:text-[68px]">
              Ils méritent
              <br />
              notre amour.
              <br />
              <span className="text-[#c28b53]">
                Et notre respect.
              </span>
            </h1>

            <p className="mt-8 max-w-xl text-lg leading-8 text-[#65746a]">
              Parce qu'aimer un chien, c'est aussi comprendre
              ses besoins, respecter ses émotions et refuser
              les pratiques qui lui font du mal.
            </p>

            <p className="mt-4 max-w-xl leading-8 text-[#65746a]">
              EthiDog vous accompagne pour mieux comprendre
              votre compagnon et contribuer à un monde plus
              respectueux du bien-être canin.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/prevention"
                className="inline-flex items-center justify-center rounded-full bg-[#234b3b] px-8 py-4 text-sm font-bold text-white shadow-lg shadow-[#234b3b]/15 transition hover:-translate-y-1 hover:bg-[#35644e]"
              >
                Découvrir la prévention →
              </Link>

              <Link
                href="/questionnaire"
                className="inline-flex items-center justify-center rounded-full border border-[#d7ded4] bg-white px-8 py-4 text-sm font-bold text-[#234b3b] transition hover:border-[#234b3b]"
              >
                Préparer mon adoption
              </Link>
            </div>

            <div className="mt-12 flex flex-wrap gap-x-6 gap-y-3 border-t border-[#e2e5dc] pt-7 text-sm font-medium text-[#6d7a70]">
              <span>✓ Prévention</span>
              <span>✓ Bien-être canin</span>
              <span>✓ Adoption responsable</span>
            </div>
          </div>

          {/* PHOTO PRINCIPALE */}
          <div className="relative mx-auto w-full max-w-[540px] pb-8">
            <div className="absolute -inset-3 bottom-5 rotate-3 rounded-[42px] bg-[#dce8d9]" />

            <div className="relative h-[440px] overflow-hidden rounded-[36px] bg-[#dce8d9] sm:h-[540px]">
              <img
                src="https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=1100&q=85"
                alt="Golden Retriever dans un environnement naturel"
                className="h-full w-full object-cover"
              />

              <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#17382a]/65 to-transparent" />

              <div className="absolute bottom-9 left-8 right-8 text-white">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#e8d5b8]">
                  Notre conviction
                </p>
                <p className="mt-3 text-2xl font-extrabold sm:text-3xl">
                  Chaque chien compte.
                </p>
              </div>
            </div>

            <div className="absolute -bottom-1 left-4 right-4 rounded-2xl border border-[#edf0e8] bg-white px-6 py-5 shadow-xl sm:-left-8 sm:right-auto">
              <p className="font-extrabold text-[#234b3b]">
                💚 Le bien-être avant l'obéissance
              </p>
              <p className="mt-1 text-sm text-[#738177]">
                Une relation fondée sur la confiance.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* MISSION */}
      <section id="mission" className="scroll-mt-24 bg-white px-5 py-24 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <span className="text-sm font-extrabold uppercase tracking-[0.2em] text-[#b77d43]">
              Notre mission
            </span>

            <h2 className="mt-5 text-4xl font-extrabold tracking-tight text-[#234b3b] sm:text-5xl">
              Le respect commence
              <br />
              par la compréhension.
            </h2>

            <p className="mt-7 text-lg leading-8 text-[#68776d]">
              Certaines pratiques dangereuses sont encore
              banalisées ou présentées comme nécessaires.
              EthiDog souhaite aider chacun à les
              reconnaître, à s'informer et à faire des
              choix plus respectueux des chiens.
            </p>
          </div>

          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {engagements.map((engagement) => (
              <div
                key={engagement.title}
                className="rounded-[28px] border border-[#e9eee6] bg-[#fffefa] p-9 text-center"
              >
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-[#edf2ea] text-4xl">
                  {engagement.icon}
                </div>

                <h3 className="mt-7 text-2xl font-extrabold text-[#234b3b]">
                  {engagement.title}
                </h3>

                <p className="mt-4 leading-8 text-[#65746a]">
                  {engagement.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* RUBRIQUES */}
      <section className="bg-[#f8f7f0] px-5 py-24 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <span className="text-sm font-extrabold uppercase tracking-[0.2em] text-[#b77d43]">
                Explorer EthiDog
              </span>

              <h2 className="mt-5 text-4xl font-extrabold text-[#234b3b] sm:text-5xl">
                Mieux comprendre.
                <br />
                Mieux accompagner.
              </h2>
            </div>

            <p className="max-w-sm leading-8 text-[#65746a]">
              Des ressources pour apprendre, réfléchir
              et améliorer le quotidien de nos compagnons.
            </p>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2">
            {rubriques.map((rubrique) => (
              <Link
                key={rubrique.href}
                href={rubrique.href}
                className="group rounded-[30px] border border-[#edf0e9] bg-white p-9 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#234b3b]/10"
              >
                <div className="flex items-start justify-between">
                  <div
                    className={`flex h-20 w-20 items-center justify-center rounded-3xl text-4xl ${rubrique.color}`}
                  >
                    {rubrique.icon}
                  </div>
                </div>

                <h3 className="mt-8 text-2xl font-extrabold text-[#234b3b]">
                  {rubrique.title}
                </h3>

                <p className="mt-4 max-w-md leading-8 text-[#68776d]">
                  {rubrique.description}
                </p>

                <span className="mt-7 inline-flex items-center gap-2 font-bold text-[#b77d43] transition-all group-hover:gap-4">
                  Explorer cette rubrique <span>→</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* PRÉVENTION */}
      <section className="bg-white px-5 py-24 sm:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
          <div className="relative overflow-hidden rounded-[36px] bg-[#e5eee1]">
            <img
              src="https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=1100&q=85"
              alt="Chien dans un environnement extérieur"
              loading="lazy"
              className="h-[380px] w-full object-cover sm:h-[480px]"
            />
          </div>

          <div>
            <span className="text-sm font-extrabold uppercase tracking-[0.2em] text-[#b77d43]">
              Prévenir la maltraitance
            </span>

            <h2 className="mt-5 text-4xl font-extrabold leading-tight text-[#234b3b] sm:text-5xl">
              Certaines pratiques
              <span className="block text-[#c28b53]">
                ne devraient jamais être banalisées.
              </span>
            </h2>

            <p className="mt-7 text-lg leading-8 text-[#65746a]">
              Colliers électriques, colliers étrangleurs,
              intimidations, violences physiques ou négligence :
              il est essentiel de comprendre les conséquences
              possibles de ces pratiques sur les chiens.
            </p>

            <p className="mt-5 leading-8 text-[#65746a]">
              EthiDog souhaite également rendre plus
              accessibles les informations sur la législation
              et les démarches de signalement en Belgique.
            </p>

            <Link
              href="/prevention"
              className="mt-9 inline-flex rounded-full bg-[#234b3b] px-8 py-4 font-bold text-white transition hover:bg-[#35644e]"
            >
              En savoir plus sur la prévention →
            </Link>
          </div>
        </div>
      </section>

      {/* ÉDUCATION */}
      <section className="bg-[#edf2ea] px-5 py-24 sm:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
          <div>
            <span className="text-sm font-extrabold uppercase tracking-[0.2em] text-[#b77d43]">
              Éducation canine
            </span>

            <h2 className="mt-5 text-4xl font-extrabold leading-tight text-[#234b3b] sm:text-5xl">
              Éduquer un chien,
              <span className="block text-[#c28b53]">
                ce n'est pas le dominer.
              </span>
            </h2>

            <p className="mt-7 text-lg leading-8 text-[#65746a]">
              Une éducation respectueuse repose sur la
              compréhension, la cohérence et la confiance.
              Elle ne nécessite pas de recourir à la douleur
              ou à l'intimidation.
            </p>

            <p className="mt-5 leading-8 text-[#65746a]">
              Apprenez à identifier les méthodes problématiques
              et à choisir un professionnel qui respecte
              le bien-être de votre compagnon.
            </p>

            <Link
              href="/education"
              className="mt-9 inline-flex rounded-full bg-[#234b3b] px-8 py-4 font-bold text-white transition hover:bg-[#35644e]"
            >
              Découvrir l'éducation respectueuse →
            </Link>
          </div>

          <div className="rounded-[36px] bg-[#234b3b] p-8 text-white sm:p-12">
            <span className="text-5xl">🐾</span>

            <p className="mt-8 text-3xl font-extrabold leading-snug sm:text-4xl">
              Un chien qui obéit n'est pas forcément
              un chien heureux.
            </p>

            <div className="my-8 h-px bg-white/20" />

            <p className="text-lg leading-8 text-[#d4e2d8]">
              Comprendre ses émotions est aussi important
              que comprendre ses comportements.
            </p>
          </div>
        </div>
      </section>

      {/* RACES */}
      <section className="bg-white px-5 py-24 sm:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
          <div className="overflow-hidden rounded-[36px] bg-[#edf2ea]">
            <img
              src="https://images.unsplash.com/photo-1558788353-f76d92427f16?auto=format&fit=crop&w=1100&q=85"
              alt="Chien photographié en extérieur"
              loading="lazy"
              className="h-[380px] w-full object-cover sm:h-[460px]"
            />
          </div>

          <div>
            <span className="text-sm font-extrabold uppercase tracking-[0.2em] text-[#b77d43]">
              Découvrir les races
            </span>

            <h2 className="mt-5 text-4xl font-extrabold leading-tight text-[#234b3b] sm:text-5xl">
              Chaque race a ses particularités.
              <span className="block text-[#c28b53]">
                Chaque chien est unique.
              </span>
            </h2>

            <p className="mt-7 text-lg leading-8 text-[#65746a]">
              Border Collie, Golden Retriever, Malinois,
              Husky ou Labrador : découvrez leurs
              caractéristiques générales, leurs besoins
              et les points de vigilance à connaître.
            </p>

            <p className="mt-5 leading-8 text-[#65746a]">
              La race ne suffit jamais à prédire le
              comportement d'un chien. Son histoire,
              son environnement et son individualité
              sont tout aussi importants.
            </p>

            <Link
              href="/races"
              className="mt-9 inline-flex rounded-full bg-[#234b3b] px-8 py-4 font-bold text-white transition hover:bg-[#35644e]"
            >
              Explorer les races de chiens →
            </Link>
          </div>
        </div>
      </section>

      {/* QUESTIONNAIRE */}
      <section className="bg-[#f8f7f0] px-5 py-24 sm:px-8">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-[36px] bg-[#234b3b] px-8 py-16 text-center text-white sm:px-16 sm:py-20">
          <span className="text-5xl">💚</span>

          <p className="mt-7 text-sm font-bold uppercase tracking-[0.2em] text-[#e6bf91]">
            Avant de franchir le pas
          </p>

          <h2 className="mx-auto mt-6 max-w-3xl text-4xl font-extrabold leading-tight sm:text-5xl">
            Adopter un chien, c'est s'engager pour toute sa vie.
          </h2>

          <p className="mx-auto mt-7 max-w-2xl text-lg leading-8 text-[#d4e2d8]">
            Temps disponible, mode de vie, environnement,
            besoins du chien : prenez quelques minutes
            pour réfléchir à votre projet grâce à notre
            questionnaire pédagogique.
          </p>

          <Link
            href="/questionnaire"
            className="mt-10 inline-flex rounded-full bg-[#e8c298] px-9 py-4 font-extrabold text-[#234b3b] transition hover:bg-white"
          >
            Préparer mon adoption →
          </Link>

          <p className="mt-6 text-sm text-[#c1d5c8]">
            Sans jugement, sans note et sans inscription.
          </p>
        </div>
      </section>
    </>
  );
}
