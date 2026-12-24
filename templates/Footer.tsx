
import Link from "next/link";

const navigation = [
  { label: "Prévention de la maltraitance", href: "/prevention" },
  { label: "Adoption responsable", href: "/adoption" },
  { label: "Éducation canine", href: "/education" },
  { label: "Races de chiens", href: "/races" },
];

export default function Footer() {
  return (
    <footer className="bg-[#19382b] text-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-3">
        <div>
          <Link
            href="/"
            className="text-2xl font-extrabold tracking-tight"
          >
            Ethi<span className="text-[#e6bf91]">Dog</span> 🐾
          </Link>

          <p className="mt-6 max-w-sm leading-7 text-[#b9cec0]">
            Sensibiliser, informer et prévenir la maltraitance
            canine. Parce que chaque chien mérite d'être
            compris, respecté et protégé.
          </p>

          <span className="mt-6 inline-block rounded-full border border-white/15 px-4 py-2 text-xs text-[#d3e1d6]">
            Initiative indépendante de sensibilisation
          </span>
        </div>

        <div>
          <h3 className="mb-6 font-extrabold">
            Découvrir
          </h3>

          <nav className="flex flex-col items-start gap-4 text-sm text-[#b9cec0]">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="transition hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div>
          <h3 className="mb-6 font-extrabold">
            EthiDog
          </h3>

          <nav className="flex flex-col items-start gap-4 text-sm text-[#b9cec0]">
            <Link
              href="/#mission"
              className="transition hover:text-white"
            >
              Notre mission
            </Link>

            <Link
              href="/questionnaire"
              className="transition hover:text-white"
            >
              Préparer une adoption
            </Link>
          </nav>

          <p className="mt-8 text-sm leading-7 text-[#b9cec0]">
            Les informations proposées sont pédagogiques
            et ne remplacent pas l'avis d'un vétérinaire
            ou d'un professionnel qualifié.
          </p>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 px-5 py-6 text-sm text-[#9fb9a8] sm:flex-row sm:px-8">
          <span>
            © 2026 EthiDog. Tous droits réservés.
          </span>

          <span>
            Comprendre. Respecter. Protéger. 🐾
          </span>
        </div>
      </div>
    </footer>
  );
}
