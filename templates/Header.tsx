
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navigation = [
  { label: "Accueil", href: "/" },
  { label: "Prévention", href: "/prevention" },
  { label: "Adoption", href: "/adoption" },
  { label: "Éducation canine", href: "/education" },
  { label: "Races de chiens", href: "/races" },
];

export default function Header() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#e9e9df] bg-[#fffdf8]/95 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-6 px-5 sm:px-8">
        <Link
          href="/"
          onClick={() => setIsOpen(false)}
          className="flex shrink-0 items-center gap-3"
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#234b3b] text-xl text-white">
            🐾
          </span>
          <span className="text-xl font-extrabold tracking-tight text-[#234b3b]">
            Ethi<span className="text-[#c28b53]">Dog</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-sm font-semibold transition-colors hover:text-[#b77d43] ${
                (pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href + "/")))
                  ? "text-[#b77d43]"
                  : "text-[#526157]"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/questionnaire"
          className="hidden rounded-full bg-[#234b3b] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#35644e] lg:inline-flex"
        >
          Préparer mon adoption ↗
        </Link>

        <button
          type="button"
          aria-label={isOpen ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
          onClick={() => setIsOpen(!isOpen)}
          className="rounded-xl border border-[#dce5db] px-4 py-2 font-semibold text-[#234b3b] lg:hidden"
        >
          {isOpen ? "Fermer ✕" : "Menu ☰"}
        </button>
      </div>

      {isOpen && (
        <nav
          id="mobile-navigation"
          className="border-t border-[#e9e9df] bg-[#fffdf8] px-6 py-6 lg:hidden"
        >
          <div className="flex flex-col gap-5">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="font-semibold text-[#234b3b]"
              >
                {item.label}
              </Link>
            ))}

            <Link
              href="/questionnaire"
              onClick={() => setIsOpen(false)}
              className="rounded-xl bg-[#234b3b] px-5 py-4 text-center font-bold text-white"
            >
              Préparer mon adoption
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
