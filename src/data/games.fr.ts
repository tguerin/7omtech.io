import type { GameText } from "./games";
import type { GameSlug } from "./types";

/** French texts of the game pages. Names are those of the games themselves. Solitaire says "vous", Itchy Trigger "tu", as in the games. */
export const gamesFr: Record<GameSlug, GameText> = {
  solitaire: {
    name: "Solitaire",
    tagline: "Les grands classiques, distribués avec soin.",
    description:
      "Huit solitaires sur des tables où l'on a envie de s'asseoir : sous les cerisiers en fleurs, parmi les étoiles ou au fond du récif.",
    status: "Sur Google Play",
    features: [
      { title: "Annulez sans remords", text: "Annuler est gratuit et illimité. Tentez un coup, changez d'avis, essayez-en un autre." },
      { title: "Un défi par jour", text: "Une nouvelle donne chaque jour, choisie parmi des donnes dont la solution est connue." },
      { title: "Fait pour le hors-ligne", text: "Pas de compte, pas besoin de connexion. Dans le train comme dans l'avion." },
      { title: "Des looks à gagner", text: "Dos de cartes, tapis et figures se débloquent simplement en jouant. Ils ne changent jamais vos chances." },
      { title: "Des donnes gagnables", text: "Demandez seulement des donnes gagnables, et une partie perdue ne sera jamais la faute du mélange." },
      { title: "Tous les écrans", text: "En portrait ou en paysage, sur téléphone, tablette et écran pliable." },
    ],
    faq: [
      { question: "Où trouver le jeu ?", answer: "Sur Google Play, pour les téléphones, tablettes et écrans pliables Android. La version iPhone et iPad arrive bientôt sur l'App Store." },
      { question: "Puis-je perdre ma progression ?", answer: "La progression est enregistrée sur votre appareil. Désinstaller le jeu l'efface, sauf si la sauvegarde de votre téléphone est activée." },
    ],
  },
  "itchy-trigger": {
    name: "DÉGAINE!",
    tagline: "Tire le premier. Ne craque pas.",
    description:
      "Un duel western à un contre un, tout en réflexes et en bluff. Tire le premier et tu gagnes la manche. Tire sur le mauvais mot et tu perds une vie.",
    status: "En test",
    features: [
      { title: "Trois boutons", text: "Tirer, esquiver, recharger. Tu n'as qu'une balle dans le barillet : ne la gâche pas." },
      { title: "Le bluff est une arme", text: "« DÉGAGE ! », « RENGAINE ! », « DÉGRAFE ! » : crie un faux signal et laisse l'autre craquer le premier." },
      { title: "Dix duellistes", text: "Chacun a une capacité secrète. Tu ne la découvres qu'en le débloquant." },
      { title: "Gadgets et looks", text: "13 gadgets pour tordre les règles. 13 revolvers et 20 tenues qui ne changent que ton allure." },
      { title: "Quatre ligues", text: "Grimpe du Saloon à la Tempête, face à des hors-la-loi de plus en plus malins." },
      { title: "Duels en ligne", text: "Des matchs classés, ou n'importe qui défié avec un lien. Le mode solo se joue sans connexion." },
    ],
    faq: [
      { question: "Quand sort le jeu ?", answer: "Il n'y a pas encore de date. Le jeu est en test, et son avancement est raconté dans le devlog, en anglais. Il sortira sur Android et iOS." },
      { question: "Comment défier un ami ?", answer: "Dans le jeu, touche EN LIGNE, puis DÉFI PAR LIEN, et envoie le lien par le message de ton choix. Dès que ton ami l'ouvre dans le jeu, le duel commence." },
      { question: "Faut-il un compte ?", answer: "Non. Le jeu en crée un tout seul, sans nom, après ton premier duel. Un pseudo n'est demandé que pour jouer en ligne." },
      { question: "Mes adversaires sont-ils réels ?", answer: "En ligne, certains le sont. D'autres sont contrôlés par l'ordinateur, pour que tu n'attendes jamais longtemps un duel." },
    ],
  },
};
