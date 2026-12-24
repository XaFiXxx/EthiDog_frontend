import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-2xl px-5 py-24 text-center">
      <h1 className="text-4xl font-extrabold text-[#234b3b]">Page introuvable</h1>
      <p className="mt-4 text-[#65746a]">Cette page n&apos;est pas disponible.</p>
      <Link href="/races" className="mt-8 inline-flex rounded-full bg-[#234b3b] px-6 py-3 font-semibold text-white">
        Découvrir les races
      </Link>
    </section>
  );
}
