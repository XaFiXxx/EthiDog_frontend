import type { Metadata } from "next";
import BreedCatalog from "@/components/BreedCatalog";
import { races } from "@/data/races";

export const metadata: Metadata = {
  title: "Races de chiens",
  description: "Explorez les races et leurs besoins avant une adoption responsable.",
};

export default function RacesPage() {
  // Pour l'instant : données locales. Plus tard, réponse de l'API publique.
  return <BreedCatalog races={races} />;
}
