import type { RaceDemo } from "@/types/RaceDemo";

// Données provisoires de l'ancien catalogue.
// Elles seront remplacées par les données publiques de l'API.
export const races: RaceDemo[] = [
  {
    slug: "border-collie",
    nom: "Border Collie",
    origine: "Royaume-Uni",
    categorie: "Berger",
    taille: "Moyen",
    activite: "Très élevée",
    description:
      "Chien souvent très actif, sensible et demandeur de stimulation mentale.",
    image:
      "https://images.dog.ceo/breeds/collie-border/n02106166_1031.jpg",
  },
  {
    slug: "golden-retriever",
    nom: "Golden Retriever",
    origine: "Écosse",
    categorie: "Retriever",
    taille: "Grand",
    activite: "Élevée",
    description:
      "Chien généralement sociable, qui apprécie les activités et les interactions.",
    image:
      "https://images.dog.ceo/breeds/retriever-golden/n02099601_10.jpg",
  },
  {
    slug: "berger-allemand",
    nom: "Berger Allemand",
    origine: "Allemagne",
    categorie: "Berger",
    taille: "Grand",
    activite: "Élevée",
    description:
      "Chien polyvalent ayant besoin d'activités physiques et mentales adaptées.",
    image:
      "https://images.dog.ceo/breeds/germanshepherd/n02106662_104.jpg",
  },
  {
    slug: "husky-siberien",
    nom: "Husky Sibérien",
    origine: "Sibérie",
    categorie: "Nordique",
    taille: "Moyen",
    activite: "Très élevée",
    description:
      "Chien endurant, souvent indépendant, avec un important besoin d'exercice.",
    image:
      "https://images.dog.ceo/breeds/husky/n02110185_10047.jpg",
  },
  {
    slug: "labrador-retriever",
    nom: "Labrador Retriever",
    origine: "Royaume-Uni",
    categorie: "Retriever",
    taille: "Grand",
    activite: "Élevée",
    description:
      "Chien généralement sociable et joueur, qui a besoin d'activités régulières.",
    image:
      "https://images.dog.ceo/breeds/labrador/n02099712_1008.jpg",
  },
  {
    slug: "beagle",
    nom: "Beagle",
    origine: "Royaume-Uni",
    categorie: "Chasse",
    taille: "Moyen",
    activite: "Élevée",
    description:
      "Chien curieux, souvent très motivé par les odeurs et l'exploration.",
    image:
      "https://images.dog.ceo/breeds/beagle/n02088364_11136.jpg",
  },
  {
    slug: "rottweiler",
    nom: "Rottweiler",
    origine: "Allemagne",
    categorie: "Molossoïde",
    taille: "Grand",
    activite: "Modérée à élevée",
    description:
      "Chien puissant nécessitant une socialisation et un accompagnement adaptés.",
    image:
      "https://images.dog.ceo/breeds/rottweiler/n02106550_10048.jpg",
  },
  {
    slug: "shiba-inu",
    nom: "Shiba Inu",
    origine: "Japon",
    categorie: "Spitz",
    taille: "Petit",
    activite: "Modérée à élevée",
    description:
      "Chien souvent indépendant, avec des besoins d'exploration et d'activité.",
    image:
      "https://images.dog.ceo/breeds/shiba/shiba-1.jpg",
  },
];
