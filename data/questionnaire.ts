import type { Etape } from "@/types/Questionnaire";

// Questions de démonstration, à remplacer plus tard par celles de l'API.
export const etapes: Etape[] = [
  {
    title: "Votre mode de vie",
    subtitle: "Commençons par comprendre votre quotidien.",
    icon: "🌿",
    questions: [
      {
        id: "motivation",
        title: "Pourquoi souhaitez-vous adopter un chien ?",
        options: [
          { label: "Partager mon quotidien avec un compagnon", value: "compagnon" },
          { label: "Pratiquer des activités ensemble", value: "activites" },
          { label: "Offrir un foyer à un chien", value: "foyer" },
          { label: "Je réfléchis encore à mes motivations", value: "reflexion" },
        ],
      },
      {
        id: "activite",
        title: "Comment décririez-vous votre rythme de vie ?",
        options: [
          { label: "Plutôt calme", value: "calme" },
          { label: "Modérément actif", value: "modere" },
          { label: "Très actif", value: "actif" },
          { label: "Variable selon les périodes", value: "variable" },
        ],
      },
    ],
  },
  {
    title: "Votre environnement",
    subtitle: "Un chien peut être heureux dans différents logements.",
    icon: "🏡",
    questions: [
      {
        id: "logement",
        title: "Dans quel type de logement vivez-vous ?",
        options: [
          { label: "Appartement", value: "appartement" },
          { label: "Maison sans jardin", value: "maison" },
          { label: "Maison avec jardin", value: "jardin" },
          { label: "Autre situation", value: "autre" },
        ],
      },
      {
        id: "foyer",
        title: "Qui partagera le quotidien du chien ?",
        options: [
          { label: "Je vis seul(e)", value: "seul" },
          { label: "Plusieurs adultes", value: "adultes" },
          { label: "Une famille avec enfants", value: "enfants" },
          { label: "Un foyer avec d'autres animaux", value: "animaux" },
        ],
      },
    ],
  },
  {
    title: "Votre disponibilité",
    subtitle: "Le temps et l'organisation sont essentiels.",
    icon: "⏰",
    questions: [
      {
        id: "absence",
        title: "Combien de temps le chien pourrait-il rester seul par jour ?",
        options: [
          { label: "Moins de 2 heures", value: "moins2" },
          { label: "Entre 2 et 4 heures", value: "2a4" },
          { label: "Entre 4 et 6 heures", value: "4a6" },
          { label: "Plus de 6 heures", value: "plus6" },
        ],
      },
      {
        id: "sorties",
        title: "Comment envisagez-vous les sorties quotidiennes ?",
        options: [
          { label: "Plusieurs promenades et activités adaptées", value: "plusieurs" },
          { label: "Des promenades régulières plutôt tranquilles", value: "regulieres" },
          { label: "Principalement l'accès au jardin", value: "jardin" },
          { label: "Je dois encore organiser cet aspect", value: "organiser" },
        ],
      },
      {
        id: "absences",
        title: "Avez-vous une solution en cas d'absence prolongée ?",
        options: [
          { label: "Oui, une personne de confiance", value: "proche" },
          { label: "Oui, un service de garde", value: "garde" },
          { label: "Pas encore, mais je peux en prévoir une", value: "prevoir" },
          { label: "Non, je n'y ai pas encore réfléchi", value: "non" },
        ],
      },
    ],
  },
  {
    title: "Votre expérience",
    subtitle: "Chaque adoption est aussi une occasion d'apprendre.",
    icon: "🐕",
    questions: [
      {
        id: "experience",
        title: "Avez-vous déjà vécu avec un chien ?",
        options: [
          { label: "Non, ce serait mon premier chien", value: "debutant" },
          { label: "Oui, pendant quelques années", value: "intermediaire" },
          { label: "Oui, j'ai une grande expérience", value: "experimente" },
        ],
      },
      {
        id: "education",
        title: "Quelle approche éducative souhaitez-vous privilégier ?",
        options: [
          { label: "Une éducation respectueuse et non coercitive", value: "respectueuse" },
          { label: "Je souhaite me renseigner sur les méthodes", value: "apprendre" },
          { label: "Je ne sais pas encore", value: "inconnu" },
        ],
      },
      {
        id: "difficultes",
        title: "Comment réagiriez-vous face à des difficultés de comportement ?",
        options: [
          { label: "Je chercherais à comprendre les causes", value: "comprendre" },
          { label: "Je demanderais conseil à un professionnel compétent", value: "professionnel" },
          { label: "Je ne sais pas encore comment réagir", value: "incertain" },
        ],
      },
    ],
  },
  {
    title: "Votre préparation",
    subtitle: "Les derniers éléments à anticiper avant l'adoption.",
    icon: "💚",
    questions: [
      {
        id: "frais",
        title: "Avez-vous anticipé les dépenses liées à un chien ?",
        description:
          "Alimentation, soins vétérinaires, prévention, équipement et imprévus.",
        options: [
          { label: "Oui, y compris les dépenses imprévues", value: "oui" },
          { label: "J'ai prévu les dépenses courantes", value: "courantes" },
          { label: "Je dois encore me renseigner", value: "renseigner" },
        ],
      },
      {
        id: "engagement",
        title: "Comment envisagez-vous cet engagement à long terme ?",
        options: [
          { label: "J'ai réfléchi aux changements possibles dans ma vie", value: "reflechi" },
          { label: "J'y pense, mais certains points restent à organiser", value: "organiser" },
          { label: "Je découvre encore les responsabilités", value: "decouvrir" },
        ],
      },
    ],
  },
];
